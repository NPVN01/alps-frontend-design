# Before a redesigned frontend goes live

- Compare every existing screen and action with the baseline; no omitted business functionality.
- Review desktop, tablet and mobile, long names, empty data and wide tables.
- Test keyboard navigation, focus trapping, Escape, labels, contrast and reduced motion.
- Confirm owner colors use the supplied owner, not row order.
- Check amounts, dates, search, filtering, sorting, column controls and pagination.
- Confirm the existing sign-in and role restrictions in isolated staging.
- Test original create/edit/save handlers, disabled buttons while saving, failed saves, safe retries, stale versions and competing saves with ten sessions.
- Keep test emails, invitations and external writes held; use labeled test records.
- Measure real initial loading/save refresh separately; a prettier mock is not a performance benchmark.
- Retain the approved frontend rollback copy and review the diff before production release.
