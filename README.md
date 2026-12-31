# David Roger | Software Quality Assurance & Engineering

Software product founder and engineering contributor with healthcare operations experience. This portfolio highlights defect investigation, business-rule validation, regression testing and application development.

## Engineering projects

| Project | Technical focus | Evidence |
| --- | --- | --- |
| [Celia](showcase/celia) | AI household assistant case study and conversational workflow illustration | 12 passing public demonstration tests |
| [Glutenous](showcase/glutenous) | Retail barcode validation and browser image recovery | 10 passing automated tests |
| [Placemaking](showcase/placemaking) | Financial calculations and calendar conflict validation | 14 passing automated tests |
| [Functional QA projects](showcase/validation) | Scheduling, pricing, CSV integrity and keyboard accessibility | Documented manual validation |

## AI application development: Celia

Designed and developed Celia, Glutenous's AI household assistant, including personalized meal and shopping workflows, conversational intent handling, and a customizable 2D avatar. Validated the integrated Beta 2 candidate in isolated Preview; full public launch pending.

[Explore the Celia case study, conceptual architecture and runnable demonstration.](showcase/celia) The demonstration uses fictional data and original, isolated sample code; the private application is not included.

The portfolio contains 24 selected source-excerpt tests plus 12 new Celia demonstration tests (36 public tests reported in total). Neither set is the full private Beta 2 test suite.

## Candidate materials

- [Engineering resume](showcase/RESUME.md)
- [Technical portfolio](showcase/PORTFOLIO.md)
- [Automated test results](showcase/TEST-RESULTS.md)

## Development and verification

Glutenous (https://glutenous.app) is a food-allergen information platform using React, TypeScript, Express and PostgreSQL. David directs product requirements, investigates defects and validates improvements. Selected modules originate from revision e37e4a9940e58e14236bbc3c8439ac8c1bdfe7a4 (November 23, 2026).

Placemaking is a collaborative application and project workflow platform. David's feature contribution is recorded in commit fcf1692 (38 changed files). Development workflows include AI-assisted implementation and review.

Run `npm ci` and `npm test` in the Glutenous and Placemaking source-excerpt projects using Node.js 24. All 24 selected automated tests passed locally on December 1, 2026. For Celia's dependency-free example, run `node --test assistant.test.mjs` in `showcase/celia`; all 12 passed locally on December 30, 2026 (Jacksonville time). See the test report for scope and environment.

Source excerpts are provided for recruitment review; rights remain with their respective holders. No general reuse license is granted. Production credentials and confidential source are excluded.
