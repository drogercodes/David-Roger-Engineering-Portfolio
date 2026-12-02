# Glutenous engineering sample

Source: Glutenous review/public-entry-branding-20261123, commit e37e4a9940e58e14236bbc3c8439ac8c1bdfe7a4 (2026-11-23). Main was at 544a5675 (2026-11-06). This is a selected source sample, not a claim that the deployed application matches this revision.

The barcode module checks retail identifier lengths and check digits, then requires consecutive matching camera readings. The original regression tests cover valid and invalid inputs and confirmation behavior. A valid checksum alone does not establish product identity or food safety.

Run with Node 24: npm ci, then npm test. No production credentials or database required.

David Roger directed product requirements, reproduced scanner issues and validated behavior in an AI-assisted development workflow. Source history attributes the barcode implementation to Codex; this sample is not presented as independently authored code.

Also includes original product image recovery implementation and six regression tests covering same-origin checks, fallback behavior and loop prevention. Total: 10 passing tests.
