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
const internalAccessExports = new Set([
  'getInternalObservationBySlug',
  'getInternalObservations',
  'isPendingObservation',
]);

type Dependency = {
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

      const importedNames = ts.isNamedImports(node.importClause?.namedBindings)
        ? node.importClause.namedBindings.elements.map(
            (element) => element.propertyName?.text ?? element.name.text,
          )
        : [];
      const dependency = { importedNames, resolvedPath: normalize(resolvedPath) };

      dependencies.push(dependency);
      visit(dependency.resolvedPath);
    });
  };

  visit(entryFile);
  return dependencies;
};

const publicRouteEntries = [
  ['/', 'app/page.tsx'],
  ['/en', 'app/[locale]/page.tsx'],
  ['/zh', 'app/[locale]/page.tsx'],
  ['/en/index', 'app/[locale]/index/page.tsx'],
] as const;

describe('public route import boundary', () => {
  it.each(publicRouteEntries)(
    '%s has no dependency on internal Observation content, queries, or modules',
    (_route, relativeEntryFile) => {
      const dependencies = collectDependencies(path.join(projectRoot, relativeEntryFile));
      const violations = dependencies.filter(({ importedNames, resolvedPath }) => {
        const usesInternalFeature = protectedFeatureRoots.some(
          (root) => resolvedPath === root || resolvedPath.startsWith(`${root}${path.sep}`),
        );
        const usesInternalContent = protectedContentModules.has(resolvedPath);
        const usesInternalAccessExport =
          resolvedPath === path.join(projectRoot, 'src/content/access.ts') &&
          importedNames.some((importedName) => internalAccessExports.has(importedName));

        return usesInternalFeature || usesInternalContent || usesInternalAccessExport;
      });

      expect(violations).toEqual([]);
    },
  );
});
