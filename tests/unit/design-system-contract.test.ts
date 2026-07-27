import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

import ts from 'typescript';
import { describe, expect, it } from 'vitest';

const workspaceRoot = join(import.meta.dirname, '..', '..');
const readWorkspaceFile = (path: string) => readFileSync(join(workspaceRoot, path), 'utf8');

const sourceFilesIn = (directory: string): string[] =>
  readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      return sourceFilesIn(path);
    }

    return /\.(?:ts|tsx|css)$/.test(entry.name) ? [path] : [];
  });

const isProhibitedThreePackage = (specifier: string) =>
  specifier === 'three' || specifier.startsWith('three/') || specifier.startsWith('@react-three/');

const hasProhibitedThreeDependency = (source: string) => {
  const sourceFile = ts.createSourceFile('dependency-check.ts', source, ts.ScriptTarget.Latest);
  let hasDependency = false;

  const visit = (node: ts.Node) => {
    if (
      ts.isImportDeclaration(node) &&
      ts.isStringLiteral(node.moduleSpecifier) &&
      isProhibitedThreePackage(node.moduleSpecifier.text)
    ) {
      hasDependency = true;
      return;
    }

    if (
      ts.isCallExpression(node) &&
      node.arguments[0] &&
      ts.isStringLiteral(node.arguments[0]) &&
      (node.expression.kind === ts.SyntaxKind.ImportKeyword ||
        (ts.isIdentifier(node.expression) && node.expression.text === 'require')) &&
      isProhibitedThreePackage(node.arguments[0].text)
    ) {
      hasDependency = true;
      return;
    }

    ts.forEachChild(node, visit);
  };

  visit(sourceFile);
  return hasDependency;
};

const prohibitedThreeDependencyFixtures = [
  "import * as THREE from 'three';",
  "import { Canvas } from '@react-three/fiber';",
  "const THREE = require('three');",
  "const fiber = require('@react-three/fiber');",
  "const THREE = await import('three');",
  "const fiber = await import('@react-three/fiber');",
] as const;

describe('design system contracts', () => {
  it.each(prohibitedThreeDependencyFixtures)(
    'rejects prohibited Three implementation dependency syntax: %s',
    (fixture) => {
      expect(hasProhibitedThreeDependency(fixture)).toBe(true);
    },
  );

  it('allows source-record prose that names an external WebGL project without importing it', () => {
    expect(
      hasProhibitedThreeDependency(
        'A commit-pinned README documents a React/WebGL console as source evidence.',
      ),
    ).toBe(false);
  });

  it('defines semantic visual, typography, spacing, and interaction tokens', () => {
    const tokens = readWorkspaceFile('src/styles/tokens.css');

    expect(tokens).toMatch(/--color-void:\s*#050608;/);
    expect(tokens).toMatch(/--color-deep-field:\s*#091019;/);
    expect(tokens).toMatch(/--color-text-primary:\s*#F2F4F1;/i);
    expect(tokens).toMatch(/--color-text-secondary:/);
    expect(tokens).toMatch(/--color-instrument-line:/);
    expect(tokens).toMatch(/--surface-(?:base|elevated|glass):/);
    expect(tokens).toMatch(/--border-(?:subtle|strong):/);
    expect(tokens).toMatch(/--focus-(?:ring|outline):/);
    expect(tokens).toMatch(
      /--accent-(?:companion-habitat|signal-scanner|voice-chamber|emotion-cinema|autonomous-core):/,
    );
    expect(tokens).toMatch(/--font-(?:display|body|telemetry):/);
    expect(tokens).toMatch(/--font-size-body:\s*1rem;/);
    expect(tokens).toMatch(/--line-height-body:/);
    expect(tokens).toMatch(/--space-(?:1|4|8):/);
    expect(tokens).toMatch(/--radius-/);
    expect(tokens).toMatch(/--border-width-/);
    expect(tokens).toMatch(/--touch-target-min:\s*44px;/);
    expect(tokens).toMatch(/--layer-/);
    expect(tokens).toMatch(/--shadow-/);
    expect(tokens).toMatch(/--surface-opacity-/);
  });

  it('provides opt-in motion vocabulary and honors reduced-motion preferences', () => {
    const motion = readWorkspaceFile('src/styles/motion.css');

    expect(motion).toMatch(/--duration-micro:\s*120ms;/);
    expect(motion).toMatch(/--duration-ui:\s*240ms;/);
    expect(motion).toMatch(/--duration-spatial:\s*1\.2s;/);
    expect(motion).toMatch(/--duration-ambient:\s*4s;/);
    expect(motion).toMatch(/\.(?:motion-)?(?:entrance|reveal|transition|ambient)/);
    expect(motion).toMatch(/(?:breathe|scan|resonate|sequence|converge)/i);
    expect(motion).toMatch(/@media\s*\(prefers-reduced-motion:\s*reduce\)/);
    expect(motion).toMatch(/animation:\s*none\s*!important/);
    expect(motion).toMatch(/transition:\s*none\s*!important/);
    expect(motion).not.toMatch(/transform:\s*none\s*!important/);
  });

  it('loads only foundation layers globally and has no page or 3D implementation dependency', () => {
    const globals = readWorkspaceFile('app/globals.css');
    const source = [
      ...sourceFilesIn(join(workspaceRoot, 'src')),
      ...sourceFilesIn(join(workspaceRoot, 'app')),
    ]
      .map((path) => readFileSync(path, 'utf8'))
      .join('\n');

    expect(globals).toContain("@import '../src/styles/tokens.css';");
    expect(globals).toContain("@import '../src/styles/motion.css';");
    expect(globals).toContain("@import '../src/styles/utilities.css';");
    expect(globals.trim()).toBe(
      [
        "@import '../src/styles/tokens.css';",
        "@import '../src/styles/motion.css';",
        "@import '../src/styles/utilities.css';",
      ].join('\n'),
    );
    expect(
      sourceFilesIn(join(workspaceRoot, 'src'))
        .concat(sourceFilesIn(join(workspaceRoot, 'app')))
        .some((path) => hasProhibitedThreeDependency(readFileSync(path, 'utf8'))),
    ).toBe(false);
    expect(source).not.toMatch(
      /<canvas\b|document\.createElement\(['"]canvas|HTMLCanvasElement|WebGLRenderingContext/i,
    );
    expect(source).not.toMatch(/(?:ProjectCard|ObservationMap)/);
  });
});
