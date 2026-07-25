import fs from 'node:fs';
import path from 'node:path';

import ts from 'typescript';
import { describe, expect, it } from 'vitest';

import { buildSitemapEntries } from '../../app/sitemap';

const projectRoot = path.resolve(__dirname, '../..');
const routeRelativePath = 'app/visual-lab/signal-lens/page.tsx';
const routePath = path.join(projectRoot, routeRelativePath);
const publicRouteEntries = [
  'app/page.tsx',
  'app/[locale]/page.tsx',
  'app/[locale]/index/page.tsx',
];
const compilerOptions: ts.CompilerOptions = {
  allowJs: false,
  jsx: ts.JsxEmit.ReactJSX,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  target: ts.ScriptTarget.ES2022,
};
const protectedRoots = [
  path.join(projectRoot, 'src/content'),
  path.join(projectRoot, 'src/features/observation-index'),
  path.join(projectRoot, 'src/features/observation-prototype'),
].map((root) => path.normalize(root));
const contentAccessModule = path.normalize(path.join(projectRoot, 'src/content/access.ts'));
const contentExamplesModule = path.normalize(path.join(projectRoot, 'src/content/examples.ts'));

type DependencyKind = 'default' | 'dynamic' | 'named' | 'namespace' | 're-export' | 'side-effect';
type Dependency = {
  kind: DependencyKind;
  resolvedPath: string;
};

const normalize = (filePath: string) => path.normalize(filePath);
const resolveDependency = (specifier: string, fromFile: string) =>
  ts.resolveModuleName(specifier, fromFile, compilerOptions, ts.sys).resolvedModule?.resolvedFileName;

const staticImportKind = (importClause: ts.ImportClause | undefined): DependencyKind => {
  if (!importClause) {
    return 'side-effect';
  }
  if (importClause.name) {
    return 'default';
  }
  if (importClause.namedBindings && ts.isNamespaceImport(importClause.namedBindings)) {
    return 'namespace';
  }
  return 'named';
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
    const recordDependency = (specifier: string, kind: DependencyKind) => {
      const resolvedPath = resolveDependency(specifier, normalizedPath);
      if (!resolvedPath) {
        return;
      }

      const normalizedDependency = normalize(resolvedPath);
      dependencies.push({ kind, resolvedPath: normalizedDependency });

      if (normalizedDependency.startsWith(`${projectRoot}${path.sep}`)) {
        visit(normalizedDependency);
      }
    };
    const visitNode = (node: ts.Node): void => {
      if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
        recordDependency(node.moduleSpecifier.text, staticImportKind(node.importClause));
      }
      if (
        ts.isExportDeclaration(node) &&
        node.moduleSpecifier &&
        ts.isStringLiteral(node.moduleSpecifier)
      ) {
        recordDependency(node.moduleSpecifier.text, 're-export');
      }
      if (
        ts.isCallExpression(node) &&
        node.expression.kind === ts.SyntaxKind.ImportKeyword &&
        node.arguments.length === 1 &&
        ts.isStringLiteral(node.arguments[0])
      ) {
        recordDependency(node.arguments[0].text, 'dynamic');
      }

      ts.forEachChild(node, visitNode);
    };

    visitNode(source);
  };

  visit(entryFile);
  return dependencies;
};

const findForbiddenDependencies = (dependencies: Dependency[]) =>
  dependencies.filter(({ resolvedPath }) =>
    protectedRoots.some((root) => resolvedPath === root || resolvedPath.startsWith(`${root}${path.sep}`)),
  );

describe('Signal Lens visual lab route boundary', () => {
  it('provides an explicitly noindex, nofollow internal route shell', () => {
    expect(fs.existsSync(routePath)).toBe(true);

    const routeSource = fs.readFileSync(routePath, 'utf8');

    expect(routeSource).toMatch(/robots:\s*\{\s*index:\s*false,\s*follow:\s*false,?\s*\}/s);
    expect(routeSource).toContain('data-route-shell="internal-signal-lens-visual-lab"');
    expect(routeSource).toContain('data-feature-mount="signal-lens-visual-lab"');
  });

  it('does not add the visual lab route to the public sitemap or navigation', () => {
    expect(buildSitemapEntries().map(({ url }) => url)).not.toContain('/visual-lab/signal-lens');

    for (const relativeEntry of publicRouteEntries) {
      expect(fs.readFileSync(path.join(projectRoot, relativeEntry), 'utf8')).not.toContain(
        '/visual-lab/signal-lens',
      );
    }
  });

  it('has no resolved dependency on Observation content or features', () => {
    expect(fs.existsSync(routePath)).toBe(true);

    expect(findForbiddenDependencies(collectDependencies(routePath))).toEqual([]);
  });

  it.each([
    ['a named import', "import { getInternalObservations } from '../src/content/access';", 'named'],
    ['a default import', "import contentAccess from '../src/content/access';", 'default'],
    ['a namespace import', "import * as contentAccess from '../src/content/access';", 'namespace'],
    ['a side-effect import', "import '../src/content/examples';", 'side-effect'],
    ['a dynamic import', "await import('../src/content/access');", 'dynamic'],
  ] as const)('rejects Observation content reached through %s', (_description, source, kind) => {
    const fixtureDirectory = fs.mkdtempSync(path.join(projectRoot, '.signal-lens-route-boundary-'));
    const fixtureEntry = path.join(fixtureDirectory, 'page.tsx');

    try {
      fs.writeFileSync(fixtureEntry, source);

      const violations = findForbiddenDependencies(collectDependencies(fixtureEntry));

      expect(violations.length).toBeGreaterThan(0);
      expect(violations).toContainEqual({
        kind,
        resolvedPath: kind === 'side-effect' ? contentExamplesModule : contentAccessModule,
      });
    } finally {
      fs.rmSync(fixtureDirectory, { force: true, recursive: true });
    }
  });

  it('rejects Observation content reached through a re-exported dependency', () => {
    const fixtureDirectory = fs.mkdtempSync(path.join(projectRoot, '.signal-lens-route-boundary-'));
    const fixtureEntry = path.join(fixtureDirectory, 'page.tsx');
    const bridge = path.join(fixtureDirectory, 'bridge.ts');

    try {
      fs.writeFileSync(fixtureEntry, "import './bridge';");
      fs.writeFileSync(bridge, "export { getInternalObservations } from '../src/content/access';");

      const violations = findForbiddenDependencies(collectDependencies(fixtureEntry));

      expect(violations.length).toBeGreaterThan(0);
      expect(violations).toContainEqual({ kind: 're-export', resolvedPath: contentAccessModule });
    } finally {
      fs.rmSync(fixtureDirectory, { force: true, recursive: true });
    }
  });
});
