# Training Portal — current frontend for design

index.html is based on the currently selected production frontend, copied read-only and sanitized for design work. Existing React 17 components, precompiled styles and application handlers are retained. A mock transport and preview CSP are added; a live Calendar shortcut is replaced by a non-network placeholder. Generic example emails use example.invalid. No business rows were downloaded.

Files:
- index.html: current UI with preview additions; start from this file.
- redesign.css: proposed visual overrides belong here.
- fixtures.js: fictional sample rows and dashboard values.
- mock-runtime.js: in-memory transport; no real saves or external delivery.
- reference/php-client.html: production bridge source for compatibility context only; do not run it in the preview.
- GEMINI-BRIEF.md: business-facing design goals.
- screenshots/: screenshots of fictional-data preview, not live employee/customer records.

The preview is a design aid. Its data and write coverage do not reproduce the complete backend, Google integrations or security model.
