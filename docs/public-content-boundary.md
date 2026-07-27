# Public content boundary

The public routes are `/`, `/en`, and `/zh`. They use public content access only and do not link to internal Observation routes. The internal routes are `/observations` and `/observations/[slug]`; they use internal access and are `noindex, nofollow`.

The access layer derives exactly three internal states: `pending` for a validated `pendingObservationSchema` record, `ready` for a validated ready Observation with `publicationStatus: 'published'`, and `draft` for a validated ready Observation whose publication status is `draft` or `unlisted`.

The public query returns only validated ready Observations with `publicationStatus: 'published'`. The internal query returns every validated content record with its derived state. Public slug lookup therefore cannot return pending or draft records; internal slug lookup can.

The sitemap uses the public query only. It always contains `/`, `/en`, and `/zh`, and adds Observation URLs only for publishable ready Observations. The public metadata helper also reads only from the public query, so it cannot build metadata for pending or draft records.

The current Registry has four published Observation records (OH-01, OH-02, OH-04, and OH-05), one pending Observation record (OH-03), and four public Observation URLs.
