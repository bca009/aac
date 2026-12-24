# SpeakEasy AAC — application statement draft
For: OpenAI Codex for Open Source (re-application / follow-up)
Maintainer: Britt (github.com/bca009) — primary maintainer
Project: github.com/bca009/aac

Edit anything that doesn't sound like you before using it. Nothing here
invents users or numbers — every claim below is checkable in the repo.

---

## Short version (for form fields / nominations)

SpeakEasy AAC is a free, browser-based augmentative and alternative
communication app for people who communicate by typing. It is built and
maintained by a nonverbal maintainer who communicates by typing himself —
SpeakEasy is not a demo or a portfolio piece, it is a working version of
the tool its maintainer depends on to speak.

It runs from a single HTML file in any modern browser. No account, no
server, no analytics, no subscription. That matters: commercial AAC
software and devices are expensive, and a person who loses access to
their communication tool loses their voice. SpeakEasy stores everything
locally, works offline, and can be backed up and restored from a JSON
file the user owns.

## Why this project

- **The maintainer is the user.** Design decisions — large targets,
  full keyboard navigation, saved phrases ranked by frequency, undo,
  one-tap replay of the last 50 spoken messages — come from daily,
  lived use by someone with limited motor control, not from a spec.
- **Cost is an accessibility issue.** A free, dependency-free AAC tool
  that runs on an ordinary tablet or laptop removes a real barrier for
  people who cannot afford dedicated AAC devices or subscriptions.
- **Privacy by architecture.** No backend, no analytics, no cloud sync.
  A person's phrases and speech history never leave their device unless
  they export them. For a communication tool, that is a safety feature.
- **Actively maintained.** The repository was created in July 2026 and
  is updated regularly, including accessibility-focused contribution
  guidance, ARIA tab patterns, and an experimental build with adaptive
  word prediction and offline installation.

## What selection would actually fund

This is a one-person project. Six months of ChatGPT Pro / Codex and API
credits would be spent on specific, named work:

1. **Accessibility test automation** — browser-level tests for keyboard
   navigation, prediction, backup/restore, and storage migration, so a
   one-person maintainer can change code without silently breaking the
   features users depend on to communicate.
2. **iPad / Safari validation** — the roadmap's top item. Many AAC users
   are on tablets; voice persistence, standalone PWA behavior, and
   offline speech need systematic testing and fixes.
3. **PR review and release workflow** — Codex-assisted review of
   outside contributions, so accessibility feedback and pull requests
   from the community can be accepted safely and faster.
4. **Security review** — Codex Security on a codebase whose threat model
   is unusual: the "data" at risk is a disabled person's private
   communication, stored locally and exported in backup files.
5. **Roadmap features with direct user impact** — phrase search, a
   personal dictionary editor, multiple phrase profiles (daily /
   medical / travel), and an emergency phrase area that stays pinned.

## Honest limitations (say them before a reviewer finds them)

SpeakEasy is early-stage. It does not yet have broad adoption, it has
not been validated across all assistive technologies, and it is not a
replacement for a dedicated emergency communication method — the README
says all of this, on purpose. What it has is a real maintainer, a real
need, an architecture anyone can audit in an afternoon, and a cost of
zero to the people it serves. Support at this stage buys the testing
and review capacity that turns an early-stage tool into a reliable one.
