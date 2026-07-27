import { posix } from 'node:path';

import { describe, expect, it } from 'vitest';

import { resolveStaticFile } from '../../scripts/static-files.mjs';

const outputDirectory = '/workspace/out';
const existingFiles = new Set(['/workspace/out/en/index.html', '/workspace/secret']);
const fileSystem = {
  existsSync: (path) => existingFiles.has(path),
  statSync: (path) => ({ isFile: () => existingFiles.has(path) }),
};

describe('static export file resolution', () => {
  it('serves a nested exported route with POSIX path semantics', () => {
    expect(
      resolveStaticFile('/en', {
        outputDirectory,
        pathApi: posix,
        fileSystem,
      }),
    ).toBe('/workspace/out/en/index.html');
  });

  it('rejects a traversal candidate outside the export directory', () => {
    expect(
      resolveStaticFile('/../secret', {
        outputDirectory,
        pathApi: posix,
        fileSystem,
      }),
    ).toBeUndefined();
  });
});
