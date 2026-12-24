# SpeakEasy AAC — Project Mission and Development Roadmap

**Maintainer:** [Britt Allen](https://github.com/bca009)  
**Project:** [SpeakEasy AAC](https://github.com/bca009/aac)  
**License:** MIT

## Why I built SpeakEasy

I am a computer consultant with a bachelor's degree in cybersecurity. I have cerebral palsy with spastic quadriplegia, am nonverbal, use a wheelchair, and type with one finger. Decades of firsthand experience with augmentative and alternative communication (AAC) inform the design of this project.

SpeakEasy AAC is a free, browser-based type-to-talk application intended to make communication more accessible without requiring a dedicated device, subscription, or account. My goal is to build a reliable, affordable tool that respects the independence and privacy of the people who use it.

## Design principles

- **Accessibility informed by lived experience.** Large targets, keyboard navigation, frequently used phrases, undo, and one-tap replay of recent speech address practical communication needs.
- **Affordability.** Plain HTML, CSS, and JavaScript keep the application lightweight and free of framework dependencies.
- **Privacy by design.** Application state is stored locally, with no application backend, analytics, or cloud synchronization. JSON backup and restore give users control over their stored data. Speech synthesis privacy and offline availability depend on the browser, operating system, and selected voice.
- **Reliability.** The original build is retained alongside an experimental build with adaptive word prediction, phrase organization, accessibility improvements, and progressive web app support. Offline application behavior requires appropriate hosting and browser support.

## Development priorities

1. **Accessibility test automation:** Add browser-level regression tests for keyboard navigation, prediction, backup and restore, and storage migration.
2. **iPad and Safari validation:** Test voice selection persistence, standalone PWA behavior, and offline speech availability.
3. **Contribution and release workflow:** Improve automated checks, pull request review, and release validation so community contributions can be integrated safely.
4. **Security review:** Examine local storage, backup import and export, and application behavior to protect potentially sensitive communication data.
5. **Communication features:** Explore phrase search, a personal dictionary editor, multiple phrase profiles, and a pinned emergency phrase area.

## How support would help

As the primary maintainer of an early-stage open-source project, I would use development assistance, including tools such as OpenAI Codex, to expand testing, improve accessibility and security, and reduce the physical barriers involved in software development.

Support would help turn the existing implementation into a more thoroughly tested and dependable communication option while keeping the project free and open source.

## Current limitations

SpeakEasy is early-stage and does not yet have demonstrated broad adoption. It has not been validated across all assistive technologies or browser and device combinations. It is not a replacement for a dedicated emergency communication method. The development priorities above are planned work, not claims of completed functionality.

## Get involved

Accessibility feedback, reproducible bug reports, testing, and contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidance.

Communication should be accessible, affordable, and under the user's control.
