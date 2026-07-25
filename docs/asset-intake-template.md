# Pending asset intake template

Use this template only to record a missing material request. It does not create an asset and it does not authorize publication.

```ts
{
  observationId: '<existing-observation-id>',
  requestedClassification: 'pending',
  requestedAssetType: 'image',
  intakeStatus: 'pending',
  missingMaterialNote:
    'No source file, provenance, rights information, or public-ready description has been provided yet.',
}
```

Choose only the requested classification and asset type. The intake must include the existing Observation ID, the literal status `pending`, and a truthful missing-material note.

Do not add a file path, external URL, source or owner claim, license claim, title, name, caption, alt text, or description. Those fields would assert that a material exists. When the real material is supplied, create a separate Asset Registry entry and complete provenance, rights, accessibility, and publication review before any content can reference it.
