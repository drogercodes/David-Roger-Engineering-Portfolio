# Test evidence

Local execution: December 1, 2026; Node 24.21.0; Vitest 4.1.11.

- Glutenous retail barcode validation: 4 passed.
- Glutenous client product image recovery: 6 passed.
- Placemaking budget: 8 passed.
- Placemaking date rules: 6 passed.

Total: 24 passed, 0 failed, 4 test files. The first isolated Glutenous run failed to resolve the parent Vitest configuration; a local configuration resolved the issue. Full app tests and deployment were not run.

## Celia public case study (December 30, 2026, Jacksonville time)

Local execution: Node 24.24.0, native `node:test`; no dependencies, network or model credentials.

- 12 passed, 0 failed, 0 skipped (1 test file).
- The runnable demo also completed successfully: a cancelled proposal was rejected when replayed and only the explicitly accepted revised example appeared in the session history.
- Reproduce: `cd showcase/celia && node --test assistant.test.mjs && node demo.mjs`.

The 12 tests cover a standalone illustrative state machine with fictional labels. They are not Celia's actual private tests. Across the two dated public runs, 36 automated tests are reported passing; this is not a single execution or a full-app quality claim.
