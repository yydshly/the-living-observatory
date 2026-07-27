import { existsSync, statSync } from 'node:fs';
import * as nodePath from 'node:path';

const defaultFileSystem = { existsSync, statSync };

export function resolveStaticFile(
  pathname,
  { outputDirectory, pathApi = nodePath, fileSystem = defaultFileSystem },
) {
  const relativePath = pathname === '/' ? 'index.html' : pathname.slice(1);
  const candidates = [
    relativePath,
    `${relativePath}.html`,
    pathApi.join(relativePath, 'index.html'),
  ];

  for (const candidate of candidates) {
    const filePath = pathApi.resolve(outputDirectory, candidate);
    const relativeCandidate = pathApi.relative(outputDirectory, filePath);
    const isOutside =
      relativeCandidate === '..' ||
      relativeCandidate.startsWith(`..${pathApi.sep}`) ||
      pathApi.isAbsolute(relativeCandidate);

    if (!isOutside && fileSystem.existsSync(filePath) && fileSystem.statSync(filePath).isFile()) {
      return filePath;
    }
  }

  return undefined;
}
