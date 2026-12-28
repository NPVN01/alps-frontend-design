# ALPs frontend design workspace

Private design repository for six ALPs apps. Start with **Training Portal**. This repository is separate from the VPS and has no automatic deployment.

| App | Folder | First design package |
| --- | --- | --- |
| Training Portal | apps/training-portal | Current frontend copy, fictional preview, Gemini brief and integration notes |
| ALPs Calendar | apps/calendar | Reserved; frontend export follows after Training design is accepted |
| Campaign Desk | apps/campaign-desk | Reserved; frontend export follows later |
| Receipt Scanner | apps/receipt-scanner | Reserved; frontend export follows later |
| Receipt Management | apps/receipt-management | Reserved; frontend export follows later |
| Central Database | apps/central-database | Reserved; frontend export follows later |

All six apps have their own folder. This first package contains actual frontend code for Training Portal only; the other five folders are clearly marked placeholders.

## Start in Gemini

Read [GEMINI.md](GEMINI.md), then [the Training brief](apps/training-portal/GEMINI-BRIEF.md). Import this private repository through Gemini's **Import code** control using your authorized GitHub account. Repository imports are snapshots; import again after the code changes. Private-repository import availability depends on the Google account's product and administrator settings.

Ask Gemini to propose the Training visual design, preserve current behavior, and return a CSS-first change with a concise change list. Bring the proposal back for review, staging integration, save/edit testing and production release. A successful mock preview is not production acceptance.

## Preview locally

With Node.js installed, run **npm run preview**, then open **http://127.0.0.1:4180/**. This serves static files on this computer only. No login, database, API credentials or VPS access is needed. React, charts, icons and fonts use the current public CDN dependencies, so those resources require internet access. Business/network requests are blocked in the preview.

The preview uses deliberately fictional records and in-memory edits. Refreshing resets those records. Email, invitations, source sync, uploads and real report exports are disabled. The reference PHP-client file is documentation only and is not loaded by the preview.

## Review workflow

1. Keep the initial snapshot as the baseline.
2. Make a design branch for one app.
3. Review desktop/mobile layouts, forms, tables, focus states and owner colors.
4. Integrate the approved frontend into isolated VPS staging.
5. Test existing permissions, loading, save/edit, retries and conflicting saves.
6. Release reviewed frontend changes with a rollback copy.

There are no GitHub Actions, deployment keys, production data exports, server configuration or automatic VPS connections in this repository.
