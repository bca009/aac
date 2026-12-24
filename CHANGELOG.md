# Changelog

## 2.0.0-beta.1 — 2026-12-23

### Added
- Version identification in the browser title and settings.
- Backup reminder for beta testers.
- Dedicated v2 development branch.

### Fixed
- Offline installation on servers without a directory index.
- Cache cleanup scoped to SpeakEasy rather than unrelated applications.
- Improved offline fallback and handling of failed cache writes.

### Known limitations
- Full browser and iPad Safari validation remains pending.
- Offline speech depends on browser, operating system and voice support.
- Export a backup before testing. Do not rely on the beta as the sole emergency communication method.

### References
- Offline fixes: 916710a
- Beta identification: d03822e
