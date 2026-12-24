# SpeakEasy AAC

SpeakEasy is a lightweight, browser-based augmentative and alternative communication (AAC) application for people who communicate by typing. Its goal is to make everyday communication more accessible, affordable and independent, including for people with limited motor control.

The project uses plain HTML, CSS and JavaScript, with no framework, account requirement, application server or analytics. It is an early-stage, independently maintained project; broad adoption and compatibility with all assistive technologies have not been established.

## Builds

| File | Purpose |
| --- | --- |
| [type-to-talk.html](type-to-talk.html) | Original type-to-speech build, with saved phrases, word prediction and keyboard navigation. |
| [speakeasy.html](speakeasy.html) | Experimental build (formerly August GPT) with expanded prediction, phrase organization, backup/restore and offline installation groundwork. |

## Experimental build features

- Saved phrases, categories, pins and frequency-based ordering.
- Adaptive unigram, bigram and trigram prediction, including saved phrase vocabulary.
- Undo after clearing text and up to 50 spoken messages with replay.
- JSON export/import of settings, phrases, history and learned vocabulary.
- ARIA tab relationships, roving tabindex and keyboard navigation.
- Web app manifest, icon and service worker for offline/installable-app groundwork.

See [AUGUST-GPT.md](AUGUST-GPT.md) for the roadmap.

## Getting started

Open either HTML file in a modern browser. Speech output requires browser support for the Web Speech API and a suitable installed or browser-provided voice.

For testing the experimental service worker, serve the repository on localhost:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000/speakeasy.html. Use HTTPS for deployment. Browser support and installation behavior vary; the experimental app is not yet fully validated across platforms.

## Privacy and reliability

SpeakEasy stores settings, phrases, speech history and prediction data in browser localStorage. The application does not include a cloud sync backend or analytics. Speech synthesis is provided by the browser/operating system; remote voices may use a network service. Check voice settings and test offline speech before relying on it.

Exported JSON backups may contain private communication and should be kept securely. Do not include real user speech history, personal data or backups in public issues or pull requests. Clearing browser storage may erase saved data; export backups regularly in the experimental build.

This is not an emergency alert system. Retain a reliable alternative communication method and verify the app on your device before using it for essential communication.

## Contributing

Accessibility feedback, bug reports and focused pull requests are welcome. Include your browser, OS, device and reproducible steps using synthetic phrases, not personal messages. Please keep changes dependency-light and preserve keyboard navigation, readable controls and data integrity. The original build should remain available while experimental changes are tested.

See [CONTRIBUTING.md](CONTRIBUTING.md) and [LICENSE](LICENSE).

## License

MIT.
