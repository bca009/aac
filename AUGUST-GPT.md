# SpeakEasy AAC experimental build

This branch is an experimental, low-risk evolution of SpeakEasy. The existing `type-to-talk.html` remains untouched so the known-good AAC build is always available.

## Implemented in `speakeasy.html`

- Installable/offline PWA groundwork with a manifest and service worker.
- JSON export/import for phrases, history, learned vocabulary, prediction data, and settings.
- Safer reset flow that explicitly reminds the user to back up first.
- Phrase categories: General, Care, Food, Medical, Tech, Emergency, and Custom.
- Pin/unpin phrases and automatically rank frequently used phrases higher.
- Adaptive trigram prediction in addition to the original unigram/bigram model.
- Phrase content contributes to prediction even before the user has trained the model.
- Undo for cleared text.
- Larger history cap (50 entries) and one-tap history replay.
- Accessible ARIA tab pattern, roving tabindex, and Arrow/Home/End keyboard navigation.
- Live status feedback for saves, imports, resets, and category changes.
- Local-first design: no analytics, account, backend, or cloud dependency.

## Next ideas

1. **True iPad packaging** — validate Safari/PWA behavior, Apple touch icons, standalone mode, and voice persistence.
2. **Phrase search** — instant filtering across categories without leaving the typing area.
3. **Reorder by drag or keyboard** — let the user set a permanent phrase order independent of usage ranking.
4. **Multiple profiles/backups** — useful for separate daily, medical, travel, or caregiver phrase sets.
5. **Prediction controls** — allow the user to reset only learned prediction data without deleting phrases/history.
6. **Personal dictionary editor** — manually add names, places, slang, acronyms, and technical terms.
7. **Optional sentence prediction** — suggest whole saved phrases when the typed prefix matches.
8. **Voice test button** — preview a voice/rate/pitch combination before leaving Settings.
9. **Emergency lock/pin area** — keep critical phrases permanently visible and require an intentional action before deleting them.
10. **Automated tests** — browser-level tests for prediction, keyboard navigation, backup/restore, and localStorage migration.

## Design rule

AAC reliability wins over framework complexity. Keep the application dependency-free unless a dependency solves a concrete accessibility or reliability problem that cannot be handled cleanly in native browser APIs.
