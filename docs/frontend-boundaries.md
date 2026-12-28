# Preserve the working connections

The original client uses runGas(method, ...args) and a google.script.run-shaped compatibility bridge. In production this bridge posts to the existing PHP API and the Hostinger VPS database. For this design copy, mock-runtime.js implements the same client-side call shape and returns fictional data. Do not conclude from the compatibility name that the app's database operations run on Google Sheets.

Preserve method names and argument order. Keep payload field names, row identity, _sheetRow, _startCol, _guard, record versions, request IDs, refresh context, server pagination and error handling. UI field labels may be clearer, but backend keys must not silently change. A top-level HTTP success can still carry an application error; keep the existing error checks.

Representative reads: checkGoogleAuth, getCoordinatorDirectory, getDashboardData, getPagePayload, getWebsiteInquiries and getWeeklyInquiryAnalytics. Representative writes include updateSheetRow, addNewPipelineLead, addNewDealRow, addNewTrainingChecklist and saveWebsiteInquiry. The source contains additional calls; preserve those too.

Production authentication, CSRF values, roles, endpoints, request retries and current access checks remain server-owned. The copied reference bridge has no runtime credentials. Never add a real CSRF value or database/API password to this package.

Preview scope: dashboard charts/KPIs and fictional table data, including Checklist and Account Receivables, with selected in-memory edits. Unknown operations are explicitly unsupported; emails, invitations, reports, attachments, source imports and other external workflows are held. Do not weaken production validation to accommodate a mock response.
