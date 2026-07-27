import type { AssetRegistry } from './schema';
import { validateAssetRegistry } from './validation';

export function createAssetRepository(registry: AssetRegistry) {
  const validated = validateAssetRegistry(registry);
  if (validated.errors.length > 0) {
    throw new Error(`Asset registry is invalid:\n${validated.errors.join('\n')}`);
  }

  return {
    getPublishedAsset(id: string) {
      return validated.registry.assets.find(
        (asset) => asset.id === id && asset.publicationStatus === 'published',
      );
    },
  };
}
