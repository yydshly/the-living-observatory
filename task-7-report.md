# Task 7 browser coverage report

Implemented browser coverage for the OH-01 published record.

- `/en` and `/zh` expose the published Observation and Field Note links, with no public-observation zero state; the Chinese Observation link copy is asserted.
- The public Observation route renders and opens its commit-pinned README source from keyboard activation.
- The internal Observation registry and Signal Lens Visual Lab stay noindexed and absent from public Home navigation.
- Both locales have no horizontal overflow at 390px and 320px.
- Both locale Homes complete their reduced-motion entrance at first paint.
- Public Observation and Field Note routes are canonical and indexable.

Verification (2026-07-27):

```text
node node_modules/@playwright/test/cli.js test tests/e2e/homepage.spec.ts tests/e2e/route-shells.spec.ts tests/e2e/public-content.spec.ts --grep-invert "review artifacts"
16 passed
```

The local shell did not expose `node` or `npm` on `PATH`. Verification used the bundled Node runtime at `C:\Users\PUA\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe` and an uncommitted temporary Playwright config to invoke the equivalent build-and-test flow.

## Fix round 1 (2026-07-27)

Added browser coverage for `/field-notes/desktop-girlfriend-source-record`: its public source-record content, the exact commit-pinned README URL, and keyboard focus/Enter activation that opens the external source. No production change was needed.

```text
Focused Task 7 suite: 17 passed
```
