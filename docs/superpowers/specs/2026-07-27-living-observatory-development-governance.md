# The Living Observatory development governance

## Purpose

Keep the stable product line inspectable and releasable while allowing bounded research, visual experiments, and Observation releases to progress independently.

## Branch roles

| Branch class | Responsibility | Direct commits | Merge condition |
| --- | --- | --- | --- |
| `main` | Canonical stable trunk and future default branch | Only this bootstrap governance commit; prohibited thereafter | A completed integration branch has passed its release gate |
| `phase-0-foundation` | Current integration baseline while the first release is assembled | Only scoped integration fixes | All included feature branches are approved and the integrated tree passes its full quality gate |
| `phase-*` | A bounded release or implementation phase | Scoped work only | Its stated phase acceptance criteria, review, and Owner decision are complete |
| `feature/*` | A future product capability, created from `main` after the initial release lands | Scoped work only | Specification, implementation plan, tests, review, and Owner approval are complete |
| `lab/*` | A disposable or internal experiment | Experimental work only | Never merges directly to `main`; validated learnings are reimplemented in a `feature/*` or `phase-*` branch |
| `fix/*` | A focused correction to a released or approved capability | One identified defect only | Regression test, scoped review, and full affected gate pass |

## Current branch map

```text
main
└── phase-0-foundation
    └── phase-1-oh01-publication
```

- `phase-1-oh01-publication` is the OH-01 release candidate. It remains isolated until Owner visual review accepts release integration.
- `phase-0-foundation` is the only approved integration target for that release candidate.
- `main` remains the long-term trunk. It receives the first integrated release only after the phase baseline has been validated.

## Stage-gated merge policy

Every feature or phase has these gates in order:

1. Approved design specification: scope, content boundaries, and acceptance criteria are explicit.
2. Approved implementation plan: independently testable tasks and branch target are explicit.
3. Implementation completion: all scoped work is committed on its own branch; temporary artifacts stay ignored.
4. Engineering gate: required content and asset validation, linting, formatting, unit tests, browser tests, production build, export verification, and diff checks pass on the candidate branch.
5. Review gate: independent code review passes; visual review passes when the change has public visual impact.
6. Owner release gate: Owner explicitly approves integration, including any documented non-blocking review limitation.
7. Integration gate: merge into the declared target, rerun the complete quality gate on the merged result, then push the target branch.

No branch skips a gate because another branch previously passed it. No pending Observation, unapproved asset, private material, or ignored review artifact may cross an integration gate.

## Integration sequence for the current release

1. Owner reviews the bilingual Homepage, OH-01 Observation, OH-01 Field Note, desktop/mobile captures, and whether unassessed continuous-motion video is acceptable as non-blocking.
2. On approval, merge `phase-1-oh01-publication` into `phase-0-foundation` locally.
3. Run the full gate on the merge result. If a check fails, stop and preserve both branches and worktrees.
4. When the integrated baseline is approved, merge `phase-0-foundation` into `main` locally.
5. Run the full gate again on `main`, push `main`, and set it as the GitHub default branch.
6. Retain the phase branches until the merged release has been verified in its intended preview or deployment environment; delete them only with Owner approval.

## Future development flow

After `main` contains the first integrated release:

1. Start every new capability from the latest `main` in an isolated worktree.
2. Use a descriptive `feature/*`, `fix/*`, or `lab/*` branch; do not branch from a previous feature branch.
3. Complete the same stage-gated process before proposing a merge back to `main`.
4. Use `phase-*` only when several bounded features must be assembled and reviewed together before a release.

## Remote policy

- `origin` is `https://github.com/yydshly/the-living-observatory.git`.
- Push feature and phase branches only after their scoped verification passes.
- Do not force-push shared or approved branches.
- Do not push temporary files, `.superpowers` review artifacts, generated screenshots, videos, local package stores, or unapproved assets.
- Do not create a pull request or merge without an explicit Owner integration decision.

## Decision record

This governance document establishes the branch model before `main` becomes the remote default branch. It does not approve the OH-01 release candidate for integration and does not change its current isolation status.
