import { z } from 'zod';
import type { AssetReference as ContentAssetReference, ContentRecord } from '../content/schema';

export const assetTypeSchema = z.enum(['image', 'video', 'audio', 'model', 'document']);
export const authenticityClassificationSchema = z.enum([
  'evidence',
  'presentation',
  'identity',
  'generated',
  'pending',
]);
export const assetSourceTypeSchema = z.enum([
  'original',
  'licensed',
  'commissioned',
  'public-domain',
  'unknown',
]);
export const licenseStatusSchema = z.enum([
  'public-use-cleared',
  'creative-commons',
  'public-domain',
  'restricted',
  'unknown',
]);
export const assetPublicationStatusSchema = z.enum(['draft', 'published']);

export const assetSourceSchema = z
  .object({
    sourceType: assetSourceTypeSchema,
    owner: z.string().trim().min(1),
    sourceUrl: z
      .url()
      .refine((url) => url.startsWith('https://'), 'must use HTTPS')
      .optional(),
    acquisitionDate: z.string().date(),
  })
  .strict();

export const assetAccessibilitySchema = z
  .object({
    altText: z.string().trim().min(1).optional(),
    visualDescription: z.string().trim().min(1).optional(),
    transcriptReference: z.string().trim().min(1).optional(),
    documentSummary: z.string().trim().min(1).optional(),
  })
  .strict();

export const assetTechnicalMetadataSchema = z
  .object({
    dimensions: z
      .object({ width: z.number().int().positive(), height: z.number().int().positive() })
      .strict()
      .optional(),
    durationSeconds: z.number().positive().optional(),
    containsSpokenContent: z.boolean().optional(),
    posterReference: z.string().trim().min(1).optional(),
    captionReference: z.string().trim().min(1).optional(),
    transcriptReference: z.string().trim().min(1).optional(),
    fallbackReference: z.string().trim().min(1).optional(),
  })
  .strict();

export const assetRegistryEntrySchema = z
  .object({
    id: z
      .string()
      .trim()
      .min(1)
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    name: z.string().trim().min(1),
    assetType: assetTypeSchema,
    source: assetSourceSchema,
    associatedObservationIds: z.array(z.string().trim().min(1)),
    authenticityClassification: authenticityClassificationSchema,
    licenseStatus: licenseStatusSchema,
    publicationStatus: assetPublicationStatusSchema,
    filePath: z.string().trim().min(1).optional(),
    externalUrl: z.url().optional(),
    description: z.string().trim().min(1),
    accessibility: assetAccessibilitySchema,
    technical: assetTechnicalMetadataSchema.optional(),
    declaredUse: z.enum(['evidence', 'presentation', 'identity']).optional(),
  })
  .strict()
  .superRefine((asset, context) => {
    if (Boolean(asset.filePath) === Boolean(asset.externalUrl)) {
      context.addIssue({
        code: 'custom',
        path: ['filePath'],
        message: 'must include exactly one local filePath or HTTPS externalUrl',
      });
    }
    if (asset.externalUrl && !asset.externalUrl.startsWith('https://')) {
      context.addIssue({
        code: 'custom',
        path: ['externalUrl'],
        message: 'must use HTTPS',
      });
    }
    if (asset.associatedObservationIds.length === 0) {
      if (
        asset.publicationStatus !== 'draft' ||
        asset.authenticityClassification !== 'presentation'
      ) {
        context.addIssue({
          code: 'custom',
          path: ['associatedObservationIds'],
          message: 'may be empty only for draft presentation material',
        });
      }
      if (asset.declaredUse !== 'presentation') {
        context.addIssue({
          code: 'custom',
          path: ['declaredUse'],
          message: 'must be presentation material when no Observation is associated',
        });
      }
    }
  });

export const pendingAssetIntakeSchema = z
  .object({
    observationId: z.string().trim().min(1),
    requestedClassification: authenticityClassificationSchema,
    requestedAssetType: assetTypeSchema,
    intakeStatus: z.literal('pending'),
    missingMaterialNote: z.string().trim().min(1),
  })
  .strict();

export type AssetRegistryEntry = z.infer<typeof assetRegistryEntrySchema>;
export type PendingAssetIntake = z.infer<typeof pendingAssetIntakeSchema>;
export type AssetRegistry = {
  assets: AssetRegistryEntry[];
  pendingIntakes: PendingAssetIntake[];
  assetReferences: ContentAssetReference[];
  observations: ContentRecord[];
};
