import { z } from 'zod';

export const localizedTextSchema = z
  .object({
    en: z.string().trim().min(1),
    zh: z.string().trim().min(1),
  })
  .strict();

export const observationSectionKeySchema = z.enum([
  'signal',
  'question',
  'hypothesis',
  'experiment',
  'experience',
  'discovery',
  'nextUnknown',
]);

export const projectStatusSchema = z.enum(['concept', 'active', 'paused', 'archived']);
export const publicationStatusSchema = z.enum(['draft', 'published', 'unlisted']);
export const readinessSchema = z.enum(['pending', 'ready']);
export const assetTruthTypeSchema = z.enum(['real', 'generated', '3d', 'video', 'audio']);
export const assetUsageSchema = z.enum(['evidence', 'presentation', 'identity']);

export const assetReferenceSchema = z
  .object({
    id: z.string().trim().min(1),
    name: z.string().trim().min(1),
    assetType: z.enum(['image', 'video', 'audio', 'model', 'document']),
    sourceType: z.enum(['first-party', 'third-party', 'commissioned']),
    licenseStatus: z.enum([
      'cleared',
      'creative-commons',
      'public-domain',
      'unverified',
      'restricted',
    ]),
    associatedObservationIds: z.array(z.string().trim().min(1)).min(1),
    publicationStatus: publicationStatusSchema,
    truthType: assetTruthTypeSchema,
    altText: localizedTextSchema,
    captionTranscriptState: z.enum(['not-required', 'available', 'missing']),
    captionTranscriptReference: z.string().trim().min(1).optional(),
    containsSpokenContent: z.boolean().default(false),
    usage: assetUsageSchema.optional(),
    path: z.string().startsWith('/assets/').optional(),
    externalUrl: z
      .url()
      .refine((url) => url.startsWith('https://'), 'must use HTTPS')
      .optional(),
  })
  .strict()
  .refine((asset) => Boolean(asset.path) !== Boolean(asset.externalUrl), {
    message: 'must include exactly one content-safe path or HTTPS external URL',
    path: ['path'],
  });

const observationSectionsSchema = z
  .object({
    signal: localizedTextSchema,
    question: localizedTextSchema,
    hypothesis: localizedTextSchema,
    experiment: localizedTextSchema,
    experience: localizedTextSchema,
    discovery: localizedTextSchema,
    nextUnknown: localizedTextSchema,
  })
  .strict();

export const observationSchema = z
  .object({
    readiness: z.literal('ready'),
    missionId: z.string().trim().min(1),
    slug: z
      .string()
      .trim()
      .min(1)
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    projectStatus: projectStatusSchema,
    publicationStatus: publicationStatusSchema,
    publicationDate: z.string().date(),
    readingTimeMinutes: z.number().int().positive(),
    projectName: localizedTextSchema,
    projectDescription: localizedTextSchema,
    coreQuestion: localizedTextSchema,
    sections: observationSectionsSchema,
    heroAssetId: z.string().trim().min(1),
    evidenceAssetIds: z.array(z.string().trim().min(1)).min(1),
    externalLinks: z.array(
      z
        .object({
          label: localizedTextSchema,
          url: z.url().refine((url) => url.startsWith('https://')),
        })
        .strict(),
    ),
    technicalTags: z.array(z.string().trim().min(1)).min(1),
    relatedObservationIds: z.array(z.string().trim().min(1)),
    relatedFieldNoteIds: z.array(z.string().trim().min(1)),
    discoveryEvidenceLabels: z
      .array(
        z.enum([
          'verified-usage-data',
          'user-research-finding',
          'early-qualitative-signal',
          'creator-observation',
          'design-hypothesis',
        ]),
      )
      .min(1),
  })
  .strict();

export const pendingObservationSchema = z
  .object({
    readiness: z.literal('pending'),
    missionId: z.string().trim().min(1),
    slug: z
      .string()
      .trim()
      .min(1)
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    projectName: z.string().trim().min(1),
    localizedNarrativeAvailable: z.literal(false),
    missingMaterials: z.array(z.string().trim().min(1)).min(1),
  })
  .strict();

export const fieldNoteSchema = z
  .object({
    id: z.string().trim().min(1),
    slug: z
      .string()
      .trim()
      .min(1)
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    type: z.enum(['research-record', 'reflection-article', 'experiment-log']),
    title: localizedTextSchema,
    abstract: localizedTextSchema,
    body: localizedTextSchema,
    publicationDate: z.string().date(),
    publicationStatus: publicationStatusSchema,
    relatedObservationIds: z.array(z.string().trim().min(1)),
    externalSources: z.array(z.url().refine((url) => url.startsWith('https://'))),
    technicalTags: z.array(z.string().trim().min(1)).optional(),
  })
  .strict();

export type LocalizedText = z.infer<typeof localizedTextSchema>;
export type AssetReference = z.infer<typeof assetReferenceSchema>;
export type Observation = z.infer<typeof observationSchema>;
export type PendingObservation = z.infer<typeof pendingObservationSchema>;
export type FieldNote = z.infer<typeof fieldNoteSchema>;
export type ContentRecord = Observation | PendingObservation;

export type ContentRegistry = {
  observations: ContentRecord[];
  fieldNotes: FieldNote[];
  assets: AssetReference[];
};
