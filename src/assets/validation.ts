import {
  assetReferenceSchema as contentAssetReferenceSchema,
  type AssetReference as ContentAssetReference,
  type Observation,
} from '../content/schema';

import { localAssetPathError } from './paths';
import {
  assetRegistryEntrySchema,
  pendingAssetIntakeSchema,
  type AssetRegistry,
  type AssetRegistryEntry,
  type PendingAssetIntake,
} from './schema';

type ParsedRegistry = {
  assets: AssetRegistryEntry[];
  pendingIntakes: PendingAssetIntake[];
  assetReferences: ContentAssetReference[];
};

export type AssetValidationResult = { errors: string[]; registry: ParsedRegistry };

const publicUseLicenses = new Set(['public-use-cleared', 'creative-commons', 'public-domain']);
const evidenceSourceTypes = new Set(['original', 'licensed', 'commissioned', 'public-domain']);
const fabricatedIntakeFields = new Set([
  'filePath',
  'externalUrl',
  'source',
  'licenseStatus',
  'name',
  'title',
  'description',
]);

const issuePath = (path: PropertyKey[]) => path.map(String).join('.') || 'record';
const assetIdFor = (asset: unknown, fallback: string) =>
  typeof asset === 'object' && asset !== null && typeof (asset as { id?: unknown }).id === 'string'
    ? (asset as { id: string }).id
    : fallback;
const assetScopesFor = (asset: unknown, fallback: string) =>
  typeof asset === 'object' &&
  asset !== null &&
  Array.isArray((asset as { associatedObservationIds?: unknown }).associatedObservationIds)
    ? (() => {
        const observationIds = (
          asset as { associatedObservationIds: unknown[] }
        ).associatedObservationIds.filter((id): id is string => typeof id === 'string');
        return observationIds.length > 0 ? observationIds : [fallback];
      })()
    : [fallback];
const intakeIdFor = (intake: unknown, fallback: string) =>
  typeof intake === 'object' &&
  intake !== null &&
  typeof (intake as { observationId?: unknown }).observationId === 'string'
    ? (intake as { observationId: string }).observationId
    : fallback;
const referenceScopesFor = (reference: unknown, fallback: string) =>
  typeof reference === 'object' &&
  reference !== null &&
  Array.isArray((reference as { associatedObservationIds?: unknown }).associatedObservationIds)
    ? (reference as { associatedObservationIds: unknown[] }).associatedObservationIds.filter(
        (id): id is string => typeof id === 'string',
      )
    : [fallback];

function scopeError(
  errors: string[],
  observationId: string,
  subject: string,
  field: string,
  message: string,
) {
  errors.push(`${observationId} ${subject}.${field} ${message}`);
}

function validateAccessibility(asset: AssetRegistryEntry, observationId: string, errors: string[]) {
  const subject = `assets.${asset.id}`;
  if (asset.assetType === 'image' && !asset.accessibility.altText) {
    scopeError(errors, observationId, subject, 'accessibility.altText', 'is required for images');
  }
  if (asset.assetType === 'video' && !asset.accessibility.visualDescription) {
    scopeError(
      errors,
      observationId,
      subject,
      'accessibility.visualDescription',
      'is required for video',
    );
  }
  if (asset.assetType === 'audio' && !asset.accessibility.transcriptReference) {
    scopeError(
      errors,
      observationId,
      subject,
      'accessibility.transcriptReference',
      'is required for audio',
    );
  }
  if (asset.assetType === 'model' && !asset.accessibility.visualDescription) {
    scopeError(
      errors,
      observationId,
      subject,
      'accessibility.visualDescription',
      'is required for 3D models',
    );
  }
  if (asset.assetType === 'document' && !asset.accessibility.documentSummary) {
    scopeError(
      errors,
      observationId,
      subject,
      'accessibility.documentSummary',
      'is required for documents',
    );
  }
  if (
    asset.assetType === 'video' &&
    asset.technical?.containsSpokenContent &&
    !asset.accessibility.transcriptReference &&
    !asset.technical.captionReference &&
    !asset.technical.transcriptReference
  ) {
    scopeError(
      errors,
      observationId,
      subject,
      'accessibility.transcriptReference',
      'is required for spoken video',
    );
  }
}

export function validateAssetRegistry(registry: AssetRegistry): AssetValidationResult {
  const errors: string[] = [];
  const parsed: ParsedRegistry = { assets: [], pendingIntakes: [], assetReferences: [] };
  const knownObservationIds = new Set(
    registry.observations.map((observation) => observation.missionId),
  );

  registry.assets.forEach((candidate, index) => {
    const assetId = assetIdFor(candidate, `asset[${index}]`);
    const scopes = assetScopesFor(candidate, 'asset-registry');
    const result = assetRegistryEntrySchema.safeParse(candidate);
    if (!result.success) {
      result.error.issues.forEach((issue) =>
        scopes.forEach((observationId) =>
          scopeError(
            errors,
            observationId,
            `assets.${assetId}`,
            issuePath(issue.path),
            issue.message,
          ),
        ),
      );
      return;
    }
    parsed.assets.push(result.data);
  });

  registry.pendingIntakes.forEach((candidate, index) => {
    const observationId = intakeIdFor(candidate, `pendingIntake[${index}]`);
    if (typeof candidate === 'object' && candidate !== null) {
      Object.keys(candidate).forEach((field) => {
        if (fabricatedIntakeFields.has(field)) {
          scopeError(
            errors,
            observationId,
            `pendingIntakes.${observationId}`,
            field,
            'must not claim or describe a material that has not been supplied',
          );
        }
      });
    }
    const result = pendingAssetIntakeSchema.safeParse(candidate);
    if (!result.success) {
      result.error.issues.forEach((issue) =>
        scopeError(
          errors,
          observationId,
          `pendingIntakes.${observationId}`,
          issuePath(issue.path),
          issue.message,
        ),
      );
      return;
    }
    if (!knownObservationIds.has(result.data.observationId)) {
      scopeError(
        errors,
        result.data.observationId,
        `pendingIntakes.${result.data.observationId}`,
        'observationId',
        'references an unknown Observation',
      );
    }
    parsed.pendingIntakes.push(result.data);
  });

  registry.assetReferences.forEach((candidate, index) => {
    const fallback = `assetReference[${index}]`;
    const scopes = referenceScopesFor(candidate, fallback);
    const result = contentAssetReferenceSchema.safeParse(candidate);
    if (!result.success) {
      result.error.issues.forEach((issue) =>
        scopes.forEach((observationId) =>
          scopeError(
            errors,
            observationId,
            `assetReferences.${fallback}`,
            issuePath(issue.path),
            issue.message,
          ),
        ),
      );
      return;
    }
    parsed.assetReferences.push(result.data);
  });

  const assetIds = new Set<string>();
  parsed.assets.forEach((asset) => {
    const scopes = assetScopesFor(asset, 'asset-registry');
    const subject = `assets.${asset.id}`;
    if (asset.associatedObservationIds.length === 0) {
      if (
        asset.authenticityClassification !== 'presentation' ||
        asset.publicationStatus !== 'draft'
      ) {
        scopeError(
          errors,
          'asset-registry',
          subject,
          'associatedObservationIds',
          'may be empty only for draft presentation material',
        );
      }
      if (asset.declaredUse && asset.declaredUse !== 'presentation') {
        scopeError(
          errors,
          'asset-registry',
          subject,
          'declaredUse',
          'must be presentation material when no Observation is associated',
        );
      }
    }
    asset.associatedObservationIds.forEach((observationId) => {
      if (!knownObservationIds.has(observationId)) {
        scopeError(
          errors,
          observationId,
          subject,
          'associatedObservationIds',
          'references an unknown Observation',
        );
      }
    });
    if (assetIds.has(asset.id)) {
      scopes.forEach((observationId) =>
        scopeError(errors, observationId, subject, 'id', 'duplicates an Asset Registry ID'),
      );
    }
    assetIds.add(asset.id);

    scopes.forEach((observationId) => {
      const pathError = localAssetPathError(asset);
      if (pathError) scopeError(errors, observationId, subject, 'filePath', pathError);
      if (asset.publicationStatus === 'published') {
        if (asset.source.sourceType === 'unknown') {
          scopeError(
            errors,
            observationId,
            subject,
            'source.sourceType',
            'must be known for published assets',
          );
        }
        if (!publicUseLicenses.has(asset.licenseStatus)) {
          scopeError(errors, observationId, subject, 'licenseStatus', 'must permit public use');
        }
      }
      if (
        asset.authenticityClassification === 'generated' &&
        (asset.declaredUse === 'evidence' || asset.declaredUse === 'identity')
      ) {
        scopeError(
          errors,
          observationId,
          subject,
          'authenticityClassification',
          'generated assets cannot be declared as evidence or identity',
        );
      }
      if (
        asset.authenticityClassification === 'evidence' &&
        !evidenceSourceTypes.has(asset.source.sourceType)
      ) {
        scopeError(
          errors,
          observationId,
          subject,
          'source.sourceType',
          'must represent real, original, commissioned, licensed, or public-domain material for evidence',
        );
      }
      validateAccessibility(asset, observationId, errors);
    });
  });

  const assetsById = new Map(parsed.assets.map((asset) => [asset.id, asset]));
  registry.observations
    .filter((observation): observation is Observation => observation.readiness === 'ready')
    .forEach((observation) => {
      const rejectGeneratedAsset = (assetId: string, field: 'heroAssetId' | 'evidenceAssetIds') => {
        if (assetsById.get(assetId)?.authenticityClassification === 'generated') {
          scopeError(
            errors,
            observation.missionId,
            `assetReferences.${assetId}`,
            field,
            'cannot use generated material',
          );
        }
      };

      rejectGeneratedAsset(observation.heroAssetId, 'heroAssetId');
      observation.evidenceAssetIds.forEach((assetId) =>
        rejectGeneratedAsset(assetId, 'evidenceAssetIds'),
      );
    });

  parsed.assetReferences.forEach((reference) => {
    const subject = `assetReferences.${reference.id}`;
    const asset = assetsById.get(reference.id);
    if (!asset) {
      reference.associatedObservationIds.forEach((observationId) =>
        scopeError(errors, observationId, subject, 'id', 'references an unknown registered asset'),
      );
      return;
    }
    reference.associatedObservationIds.forEach((observationId) => {
      if (!asset.associatedObservationIds.includes(observationId)) {
        scopeError(
          errors,
          observationId,
          subject,
          'associatedObservationIds',
          'does not match the registered asset association',
        );
      }
      if (asset.publicationStatus !== 'published') {
        scopeError(errors, observationId, subject, 'publicationStatus', 'must be published');
      }
      if (!publicUseLicenses.has(asset.licenseStatus)) {
        scopeError(errors, observationId, subject, 'licenseStatus', 'must permit public use');
      }
      if (asset.authenticityClassification === 'pending') {
        scopeError(errors, observationId, subject, 'id', 'must not resolve to a pending asset');
      }
      if (
        (reference.usage === 'evidence' || reference.usage === 'identity') &&
        asset.authenticityClassification === 'generated'
      ) {
        scopeError(
          errors,
          observationId,
          subject,
          'usage',
          'cannot use generated material as evidence or identity',
        );
      }
    });
  });

  return { errors, registry: parsed };
}

export function assertAssetGovernance(registry: AssetRegistry): void {
  const { errors } = validateAssetRegistry(registry);
  if (errors.length > 0) {
    throw new Error(`Asset governance validation failed:\n${errors.join('\n')}`);
  }
}
