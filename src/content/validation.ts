import {
  assetReferenceSchema,
  fieldNoteSchema,
  observationSchema,
  pendingObservationSchema,
  type AssetReference,
  type ContentRecord,
  type ContentRegistry,
  type FieldNote,
  type Observation,
} from './schema';

type ParsedRegistry = {
  observations: ContentRecord[];
  fieldNotes: FieldNote[];
  assets: AssetReference[];
};

export type ContentValidationResult = {
  errors: string[];
  registry: ParsedRegistry;
};

const issuePath = (path: PropertyKey[]) => path.map(String).join('.') || 'record';
const missionIdFor = (record: unknown, fallback: string) =>
  typeof record === 'object' &&
  record !== null &&
  typeof (record as { missionId?: unknown }).missionId === 'string'
    ? (record as { missionId: string }).missionId
    : fallback;

const assetIdFor = (asset: unknown, fallback: string) =>
  typeof asset === 'object' && asset !== null && typeof (asset as { id?: unknown }).id === 'string'
    ? (asset as { id: string }).id
    : fallback;

const assetMissionsFor = (asset: unknown) =>
  typeof asset === 'object' &&
  asset !== null &&
  Array.isArray((asset as { associatedObservationIds?: unknown }).associatedObservationIds)
    ? (asset as { associatedObservationIds: unknown[] }).associatedObservationIds.filter(
        (mission): mission is string => typeof mission === 'string',
      )
    : [];

export function validateContentRegistry(registry: ContentRegistry): ContentValidationResult {
  const errors: string[] = [];
  const parsed: ParsedRegistry = { observations: [], fieldNotes: [], assets: [] };

  registry.observations.forEach((record, index) => {
    const missionId = missionIdFor(record, `observation[${index}]`);
    const result =
      (record as { readiness?: unknown }).readiness === 'pending'
        ? pendingObservationSchema.safeParse(record)
        : observationSchema.safeParse(record);

    if (!result.success) {
      result.error.issues.forEach((issue) =>
        errors.push(`${missionId} ${issuePath(issue.path)} ${issue.message}`),
      );
      return;
    }

    parsed.observations.push(result.data);
  });

  registry.fieldNotes.forEach((note, index) => {
    const result = fieldNoteSchema.safeParse(note);
    if (!result.success) {
      const noteId =
        typeof (note as { id?: unknown }).id === 'string' ? note.id : `fieldNote[${index}]`;
      result.error.issues.forEach((issue) =>
        errors.push(`${noteId} ${issuePath(issue.path)} ${issue.message}`),
      );
      return;
    }
    parsed.fieldNotes.push(result.data);
  });

  registry.assets.forEach((asset, index) => {
    const result = assetReferenceSchema.safeParse(asset);
    if (!result.success) {
      const missions = assetMissionsFor(asset);
      const scope = missions.length > 0 ? missions : [`asset[${index}]`];
      const assetId = assetIdFor(asset, `asset[${index}]`);
      result.error.issues.forEach((issue) => {
        scope.forEach((missionId) =>
          errors.push(`${missionId} assets.${assetId}.${issuePath(issue.path)} ${issue.message}`),
        );
      });
      return;
    }
    parsed.assets.push(result.data);
  });

  const observationIds = new Set(parsed.observations.map((observation) => observation.missionId));
  const readyObservationIds = new Set(
    parsed.observations
      .filter((observation): observation is Observation => observation.readiness === 'ready')
      .map((observation) => observation.missionId),
  );
  const publishedObservationIds = new Set(
    parsed.observations
      .filter((observation): observation is Observation => observation.readiness === 'ready')
      .filter((observation) => observation.publicationStatus === 'published')
      .map((observation) => observation.missionId),
  );
  const publishedFieldNoteIds = new Set(
    parsed.fieldNotes
      .filter((note) => note.publicationStatus === 'published')
      .map((note) => note.id),
  );
  const slugOwners = new Map<string, string>();
  const fieldNoteSlugOwners = new Map<string, string>();

  const validateAssetForPublicUse = (asset: AssetReference, missionId: string) => {
    if (!['cleared', 'creative-commons', 'public-domain'].includes(asset.licenseStatus)) {
      errors.push(`${missionId} assets.${asset.id}.licenseStatus is not cleared for public use`);
    }
    if (asset.publicationStatus !== 'published') {
      errors.push(
        `${missionId} assets.${asset.id}.publicationStatus is not published for public use`,
      );
    }
    if (
      asset.assetType === 'video' &&
      asset.containsSpokenContent &&
      (asset.captionTranscriptState !== 'available' || !asset.captionTranscriptReference)
    ) {
      errors.push(
        `${missionId} assets.${asset.id}.captionTranscriptState requires a caption or transcript reference`,
      );
    }
  };

  parsed.observations.forEach((observation) => {
    const owner = slugOwners.get(observation.slug);
    if (owner) {
      errors.push(`${observation.missionId} slug duplicates ${owner}`);
    } else {
      slugOwners.set(observation.slug, observation.missionId);
    }
  });

  parsed.fieldNotes.forEach((note) => {
    const owner = fieldNoteSlugOwners.get(note.slug);
    if (owner) {
      errors.push(`${note.id} slug duplicates ${owner}`);
    } else {
      fieldNoteSlugOwners.set(note.slug, note.id);
    }

    note.relatedObservationIds.forEach((missionId) => {
      if (!observationIds.has(missionId)) {
        errors.push(`${note.id} relatedObservationIds references unknown mission ${missionId}`);
      }
    });
  });

  parsed.assets.forEach((asset) => {
    asset.associatedObservationIds.forEach((missionId) => {
      if (!observationIds.has(missionId)) {
        errors.push(
          `${missionId} assets.${asset.id}.associatedObservationIds references unknown mission ${missionId}`,
        );
        return;
      }
      if (readyObservationIds.has(missionId)) {
        validateAssetForPublicUse(asset, missionId);
      }
    });
  });

  parsed.observations
    .filter((observation): observation is Observation => observation.readiness === 'ready')
    .forEach((observation) => {
      observation.relatedObservationIds.forEach((relatedId) => {
        if (!publishedObservationIds.has(relatedId)) {
          errors.push(
            `${observation.missionId} relatedObservationIds references unpublished or unknown mission ${relatedId}`,
          );
        }
      });
      observation.relatedFieldNoteIds.forEach((relatedId) => {
        if (!publishedFieldNoteIds.has(relatedId)) {
          errors.push(
            `${observation.missionId} relatedFieldNoteIds references unpublished or unknown Field Note ${relatedId}`,
          );
        }
      });
      if (observation.relatedObservationIds.length + observation.relatedFieldNoteIds.length === 0) {
        errors.push(
          `${observation.missionId} relatedContent requires a related published Observation or Field Note`,
        );
      }

      const assetsById = new Map(parsed.assets.map((asset) => [asset.id, asset]));
      const validateRequiredAsset = (
        assetId: string,
        field: 'heroAssetId' | 'evidenceAssetIds',
      ) => {
        const asset = assetsById.get(assetId);
        if (!asset) {
          errors.push(`${observation.missionId} ${field} references an unknown asset ${assetId}`);
          return;
        }
        if (!asset.associatedObservationIds.includes(observation.missionId)) {
          errors.push(
            `${observation.missionId} ${field} asset ${assetId} is not associated with this mission`,
          );
        }
        if (asset.truthType !== 'real') {
          errors.push(`${observation.missionId} ${field} asset ${assetId} must be real`);
        }
      };

      validateRequiredAsset(observation.heroAssetId, 'heroAssetId');
      if (observation.evidenceAssetIds.length === 0) {
        errors.push(
          `${observation.missionId} evidenceAssetIds requires at least one real evidence asset`,
        );
      }
      observation.evidenceAssetIds.forEach((assetId) =>
        validateRequiredAsset(assetId, 'evidenceAssetIds'),
      );
    });

  return { errors, registry: parsed };
}

export function assertContentReadiness(registry: ContentRegistry): void {
  const { errors } = validateContentRegistry(registry);
  if (errors.length > 0) {
    throw new Error(`Content readiness validation failed:\n${errors.join('\n')}`);
  }
}
