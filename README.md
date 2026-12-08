# David Roger | Software Engineering Showcase

Selected engineering and QA work for recruitment review. Source excerpts remain the property of their respective rights holders; no general reuse license is granted.

## Start here

| Sample | Focus | Verified tests |
| --- | --- | --- |
| [Glutenous](showcase/glutenous) | TypeScript retail barcode validation, browser image recovery | 10 |
| [Placemaking](showcase/placemaking) | Integer-cent budget rules, calendar conflict validation | 14 |
| [Additional validation case notes](showcase/validation) | Boundary conditions, CSV validation, keyboard accessibility | Manual case notes only |

## Reproduce

Use Node.js 24. In each sample directory run npm ci followed by npm test. No live services or production credentials are needed. The selected original tests passed locally on December 1, 2026, using Node 24.21.0 and Vitest 4.1.11. These are isolated tests, not full application certification.

## Development history and contribution

Glutenous is a food-allergen information platform (https://glutenous.app), with React, TypeScript, Express and PostgreSQL. Its source history spans January through November 2026. The selected modules come from November 23 revision e37e4a9940e58e14236bbc3c8439ac8c1bdfe7a4; this is not a verified deployed revision. David directs product requirements, reproduces issues, evaluates behavior and uses AI-assisted implementation and review.

Placemaking is a collaborative application and project workflow platform. Commit fcf1692 is attributed to David Roger and contains 38 changed files. The selected excerpts and tests are authorized for portfolio use. AI assistance is part of the development workflow; commit attribution does not establish unaided authorship.

## Review scope

This repository contains selected, isolated source samples only. Full production source, internal business strategy and historical application snapshots are excluded. The additional validation notes do not claim automated test results or include unlocated original source.

## Candidate materials

- [Engineering resume](showcase/RESUME.md)
- [Technical portfolio](showcase/PORTFOLIO.md)
- [Test evidence](showcase/TEST-RESULTS.md)
