import fs from 'node:fs';
import path from 'node:path';

import ts from 'typescript';
import { describe, expect, it } from 'vitest';

const projectRoot = path.resolve(__dirname, '../..');
const compilerOptions: ts.CompilerOptions = {
  allowJs: false,
  jsx: ts.JsxEmit.ReactJSX,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  target: ts.ScriptTarget.ES2022,
};

const protectedFeatureRoots = [
  path.join(projectRoot, 'src/features/observation-index'),
  path.join(projectRoot, 'src/features/observation-prototype'),
];
const protectedContentModules = new Set([
  path.join(projectRoot, 'src/content/examples.ts'),
  path.join(projectRoot, 'src/content/pending-observations.ts'),
]);
const publicAccessExports = new Set(['getPublicObservations', 'getPublicFieldNotes']);
const contentAccessModule = path.join(projectRoot, 'src/content/access.ts');

type Dependency = {
  hasDefaultImport: boolean;
  hasNamespaceImport: boolean;
  importedNames: string[];
  resolvedPath: string;
};

const normalize = (filePath: string) => path.normalize(filePath);

const resolveDependency = (specifier: string, fromFile: string) => {
  const result = ts.resolveModuleName(specifier, fromFile, compilerOptions, ts.sys);

  return result.resolvedModule?.resolvedFileName;
};

const collectDependencies = (entryFile: string) => {
  const visited = new Set<string>();
  const dependencies: Dependency[] = [];

  const visit = (filePath: string) => {
    const normalizedPath = normalize(filePath);
    if (visited.has(normalizedPath) || !fs.existsSync(normalizedPath)) {
      return;
    }

    visited.add(normalizedPath);
    const source = ts.createSourceFile(
      normalizedPath,
      fs.readFileSync(normalizedPath, 'utf8'),
      ts.ScriptTarget.Latest,
      true,
    );

    source.forEachChild((node) => {
      if (!ts.isImportDeclaration(node) || !ts.isStringLiteral(node.moduleSpecifier)) {
        return;
      }

      const resolvedPath = resolveDependency(node.moduleSpecifier.text, normalizedPath);
      if (!resolvedPath) {
        return;
      }

      const namedBindings = node.importClause?.namedBindings;
      const importedNames =
        namedBindings && ts.isNamedImports(namedBindings)
          ? node.importClause.namedBindings.elements.map(
              (element) => element.propertyName?.text ?? element.name.text,
            )
          : [];
      const dependency = {
        hasDefaultImport: Boolean(node.importClause?.name),
        hasNamespaceImport: Boolean(namedBindings && ts.isNamespaceImport(namedBindings)),
        importedNames,
        resolvedPath: normalize(resolvedPath),
      };

      dependencies.push(dependency);
      if (dependency.resolvedPath !== contentAccessModule) {
        visit(dependency.resolvedPath);
      }
    });
  };

  visit(entryFile);
  return dependencies;
};

const findBoundaryViolations = (dependencies: Dependency[]) =>
  dependencies.filter(({ hasDefaultImport, hasNamespaceImport, importedNames, resolvedPath }) => {
    const usesInternalFeature = protectedFeatureRoots.some(
      (root) => resolvedPath === root || resolvedPath.startsWith(`${root}${path.sep}`),
    );
    const usesInternalContent = protectedContentModules.has(resolvedPath);
    const usesUnauthorizedContentAccess =
      resolvedPath === contentAccessModule &&
      (hasDefaultImport ||
        hasNamespaceImport ||
        importedNames.length === 0 ||
        importedNames.some((importedName) => !publicAccessExports.has(importedName)));

    return usesInternalFeature || usesInternalContent || usesUnauthorizedContentAccess;
  });

const publicRouteEntries = [
  ['/', 'app/page.tsx'],
  ['/en', 'app/[locale]/page.tsx'],
  ['/zh', 'app/[locale]/page.tsx'],
  ['/en/index', 'app/[locale]/index/page.tsx'],
  ['/zh/index', 'app/[locale]/index/page.tsx'],
] as const;

describe('public route import boundary', () => {
  it.each([
    [
      'a named content-access factory import',
      "import { createContentAccess } from '../src/content/access';\ncreateContentAccess({} as never).getInternalObservations();",
    ],
    [
      'a namespace content-access import',
      "import * as contentAccess from '../src/content/access';\ncontentAccess.getInternalObservations();",
    ],
    [
      'a default content-access import',
      "import contentAccess from '../src/content/access';\ncontentAccess.getInternalObservations();",
    ],
    [
      'a named internal query import',
      "import { getInternalObservations } from '../src/content/access';\ngetInternalObservations();",
    ],
    [
      'a named public query import',
      "import { getPublicObservations } from '../src/content/access';\ngetPublicObservations();",
      0,
    ],
    [
      'a named public Field Note query import',
      "import { getPublicFieldNotes } from '../src/content/access';\ngetPublicFieldNotes();",
      0,
    ],
  ])(
    'enforces the content-access allowlist for %s',
    (_description, source, expectedViolations = 1) => {
      const fixtureDirectory = fs.mkdtempSync(
        path.join(projectRoot, '.public-route-import-boundary-'),
      );
      const fixtureEntry = path.join(fixtureDirectory, 'page.tsx');

      try {
        fs.writeFileSync(fixtureEntry, source);

        const directContentAccessDependency = collectDependencies(fixtureEntry).filter(
          ({ resolvedPath }) => resolvedPath === contentAccessModule,
        );

        expect(findBoundaryViolations(directContentAccessDependency)).toHaveLength(
          expectedViolations,
        );
      } finally {
        fs.rmSync(fixtureDirectory, { force: true, recursive: true });
      }
    },
  );

  it.each(publicRouteEntries)(
    '%s has no dependency on internal Observation content, queries, or modules',
    (_route, relativeEntryFile) => {
      const dependencies = collectDependencies(path.join(projectRoot, relativeEntryFile));
      const violations = findBoundaryViolations(dependencies);

      expect(violations).toEqual([]);
    },
  );
});
