# SpeakEasy AAC

SpeakEasy is a lightweight, local-first type-to-talk AAC app built with plain HTML, CSS, and JavaScript.

## Builds

- `type-to-talk.html` — known-good original build.
- `august-gpt.html` — experimental August GPT build with additional accessibility, resilience, organization, and prediction features.

## August GPT highlights

- JSON backup and restore.
- Phrase categories and pinned phrases.
- Usage-based phrase ranking.
- Adaptive unigram, bigram, and trigram word prediction.
- Saved phrases contribute to prediction immediately.
- Undo for cleared text.
- 50-item spoken history with one-tap replay.
- PWA manifest and service worker for offline/installable-app groundwork.
- ARIA tab relationships and keyboard navigation.
- Local-only application state in browser `localStorage`; no analytics, account, backend, or cloud sync.

See [`AUGUST-GPT.md`](AUGUST-GPT.md) for the branch roadmap and next ideas.

## Running it

Open `type-to-talk.html` or `august-gpt.html` in a browser. For service-worker/offline behavior, serve the repository over HTTP(S) rather than opening the file directly.

The project intentionally avoids framework dependencies: for AAC, reliability and fast startup are more important than adding a build system for its own sake.
