# Celia | AI application engineering case study

**David Roger — Founder, Glutenous**  
**Focus:** AI-assisted application development, personalized interaction, full-stack integration and software quality assurance.

Celia is the household assistant within [Glutenous](https://glutenous.app), a food-allergen information platform. The goal is to reduce decision fatigue by bringing household context, shopping and meal planning into a conversational experience.

## Product engineering experience

- Designed and developed conversational intent handling and personalized meal and shopping workflows.
- Developed a customizable 2D companion experience with avatar preferences and accessible controls.
- Directed iterative development of the React/TypeScript application, Express APIs and PostgreSQL-backed workflows using AI-assisted implementation and review.
- Investigated defects, established acceptance criteria, exercised API and browser behavior, and validated candidate releases with regression, integration and end-to-end testing.
- Evaluated the integrated Beta 2 release candidate in an isolated Preview environment; the full public Beta 2 launch remains pending.

These are product-level accomplishments, not claims that a new foundation model was trained or that all potential AI responses have been validated.

## Architecture overview

The following conceptual diagram describes responsibilities rather than the actual private implementation. It intentionally omits internal services, prompts, schemas, routing, integrations, hosting and operational details.

```mermaid
flowchart LR
    UI[Conversation and avatar UI] --> I[Interpret requested action]
    I --> C[Use household context]
    C --> W[Prepare meal or shopping workflow]
    W --> P[Present recommendation]
    P --> R[Review or revise]
    R --> UI
    T[Requirements and test cases] -. verify .-> I
    T -. verify .-> W
    T -. verify .-> UI
```

## Selected engineering evidence

The integrated private candidate was checked on December 30, 2026: 3,625 regression tests, 161 browser tests and 61 PostgreSQL integration tests passed. These are whole-application counts, not Celia-only counts. This is a summary of private validation; those suites and logs are not included here. Public launch and final physical-device acceptance are separate release milestones.

## Runnable public illustration

To make this case study independently reviewable, this directory includes a **newly written, AI-assisted demonstration**, with fictional labels (Example A, B and C) and benign preferences. It models a small conversational task lifecycle: propose, revise, cancel or accept a recommendation, reject stale actions and avoid repeated accepted choices. No production source was used in this example. It is not the actual Celia recommendation engine, a deployed model, a food-safety checker or an application integration.

| File | What a reviewer can inspect |
| --- | --- |
| [assistant.mjs](assistant.mjs) | In-memory session state and explicit structured-intent transitions |
| [assistant.test.mjs](assistant.test.mjs) | 12 executable regression tests covering happy paths, invalid inputs, stale actions, no-match outcomes and session isolation |
| [demo.mjs](demo.mjs) | Runnable transcript that exercises preference changes, cancellation and explicit acceptance |

From this directory, with Node.js 24 (no packages or credentials required):

```bash
node --test assistant.test.mjs
node demo.mjs
```

Expected result: 12 passing tests. The demo ends with only Example B accepted; the earlier cancelled proposal cannot be replayed. The numeric proposal token is only a local demonstration of state correlation, not an authentication or security token. The process is local and deterministic, with no model, network calls, persistence or external side effects.

The public tests verify the behavior of this small example only. They do not establish the accuracy of Celia's production recommendations or any food-safety outcomes.

## Public sharing boundary

This case study is intentionally separate from Glutenous and does not disclose its production code, proprietary algorithms, trained or configured models, internal prompts, unreleased artwork, product data, customer or household records, service configuration, credentials or private deployment details. No private repository or environment access is granted by this showcase.
