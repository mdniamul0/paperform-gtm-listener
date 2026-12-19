# Changelog

## v1.0.0 (2026-12-19)
- First release.
- Listens to the `PaperformSubmission` event that Paperform's own embed script fires after a submission is saved, and pushes one `paperform_submit` event with form_id and page_path.
- Works with inline, popup and full page embeds that use the official embed code.
- Run-once guard, empty data check, 3-second double-fire guard (by submission ID).
