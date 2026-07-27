import type { AssetRegistryEntry } from './schema';

const permittedRoots = new Set([
  'evidence',
  'presentation',
  'identity',
  'generated',
  'pending',
  'video',
  'audio',
  '3d',
  'fallbacks',
]);

const assetIdSegment = '[a-z0-9]+(?:-[a-z0-9]+)*';
const filenameSegment = '[^/\\\\]+\\.[^/\\\\]+';
const standardPath = new RegExp(
  `^/assets/(${[...permittedRoots].join('|')})/(${assetIdSegment})/(${filenameSegment})$`,
);
const projectPath = new RegExp(
  `^/assets/projects/${assetIdSegment}/(${assetIdSegment})/(${filenameSegment})$`,
);

export function localAssetPathError(
  asset: Pick<AssetRegistryEntry, 'id' | 'filePath' | 'authenticityClassification'>,
): string | null {
  if (!asset.filePath) return null;
  if (asset.filePath.includes('..') || asset.filePath.includes('\\\\')) {
    return 'must be a normalized public /assets/ path';
  }

  const standardMatch = asset.filePath.match(standardPath);
  const projectMatch = asset.filePath.match(projectPath);
  if (!standardMatch && !projectMatch) {
    return 'must use /assets/<classification>/<asset-id>/<filename> or an assigned project folder';
  }
  if (standardMatch && standardMatch[2] !== asset.id) {
    return 'must include the matching asset ID directory';
  }
  if (standardMatch && standardMatch[1] !== asset.authenticityClassification) {
    return 'must be stored in its matching authenticity classification directory';
  }
  if (projectMatch && projectMatch[1] !== asset.id) {
    return 'must include the matching asset ID directory';
  }
  return null;
}
