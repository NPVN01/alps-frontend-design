# Start here: Training Portal visual refresh

You are reviewing a frontend-only design copy, not the live app. Work only on apps/training-portal and shared design tokens for this first task. The other five app folders are reserved, not complete application exports.

Read apps/training-portal/GEMINI-BRIEF.md and docs/frontend-boundaries.md before changing code. Inspect screenshots for the current look, then propose one coherent visual direction.

Keep the existing original screens, navigation, fields, form handlers, table filtering/pagination, edit dialogs, save states and semantic owner/status colors. Do not replace the app with a new decorative dashboard that omits workflows.

Start with apps/training-portal/redesign.css. If markup changes are necessary, keep IDs, handler names, function arguments, field names, version guards and accessibility attributes, and describe the exact changes. Preserve the compatibility bridge; google.script.run in the client does not mean business operations still run on Apps Script.

Do not modify authentication, roles, API contracts, database operations, source sync or delivery rules. Do not add live app URLs, credentials, tracking, email sending or remote save calls. The local mock is for visual review and cannot establish production correctness or permissions.

Return the changed files and a short list of visual changes and integration considerations. A reviewer will test the proposal in private staging before any production publication.
