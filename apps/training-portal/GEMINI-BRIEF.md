# Design brief: improve the Training Portal people already use

The users are a remote training and operations team. They need to find accounts quickly, scan wide tables, see who owns a deal, edit a record confidently and understand when saving is complete. Preserve the current business workflows while making the interface calmer and easier to use.

## Desired outcome

- A consistent ALPs identity, clear typography, restrained colors and comfortable spacing.
- Clear navigation across sales, training and finance workspaces.
- Better hierarchy for headings, filters, totals and primary actions.
- Dense tables that remain readable without wasting screen space. Keep horizontal scrolling where needed.
- Clear view/edit dialogs, required fields, validation, unsaved/saving/success/error states.
- Useful tablet/mobile behavior: collapsible navigation and accessible dialogs; never simply hide important columns or actions.
- Visible keyboard focus, readable contrast and reduced-motion support.

## Preserve these screens

Dashboard; Weekly Report; Summary Report; Website Inquiries; Centralized Pipeline; Angelo's Pipeline; Hazel's Pipeline; Angelo's Deals; Hazel's Deals; Closed-Lost Pipeline; Training Key Accounts; Training Checklist; Training Materials; Public Classes Data 2026; PC 2026; Account Receivables. Calendar remains an external app shortcut, represented by a placeholder in this preview.

## Business details that matter

Account Receivables owner colors must follow the actual deal owner supplied in the data. They must not alternate with row position or be guessed from company names. Preserve green for Angelo and pink for Hazel unless an explicit later business decision changes the mapping. Keep status colors distinct from ownership.

Keep amount/date formatting, column controls, filters, search, server pagination, per-row actions, checklist checkboxes, assignment selectors, confirmation dialogs and report entry points. Disabled integration actions in the preview should explain that they are disabled; do not simulate successful delivery.

## First delivery

Propose a clear visual direction, then provide CSS overrides and the smallest necessary markup changes. Do not switch React versions, introduce another application framework, rebuild backend logic or add animation-heavy dependencies. Explain what changed in plain business language and identify any additional integration work.
