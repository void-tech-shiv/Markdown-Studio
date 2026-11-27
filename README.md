# Markdown Studio — Live Markdown Editor

![Markdown Studio concept cover](assets/cover.svg)

A React and Vite Markdown writing workspace based on the original freeCodeCamp Markdown Previewer project. Write Markdown, preview formatted content, and export local documents.

**Status:** Implemented frontend prototype. Browser security regression tests, dependency audit, production build and live deployment are pending verification.

## Features
- Live GitHub-flavoured Markdown rendering using Marked.
- DOMPurify sanitization before display, with a restricted preview policy.
- Split, editor-only and preview-only workspace modes.
- Bold, italic, code, heading and link formatting controls.
- Local draft autosaving, character/word/line counts, clipboard copy and Markdown file export.
- Prism highlighting for a limited set of built-in languages.
- Responsive layout with accessible controls.

## Run locally

Use Node.js 22.12+ or Node.js 24.

```bash
npm ci
npm run dev
```

Open the URL printed by Vite.

```bash
npm test
npm run lint
npm run build
```

## Architecture
- src/App.jsx — editor state, draft storage and workspace controls.
- src/renderMarkdown.js — Marked parsing, DOMPurify sanitization and Prism highlighting.
- src/editorLogic.js — formatting and document statistics.
- src/index.css — responsive workspace design.
- tests/editor.test.js — pure editor logic tests.
- assets/cover.svg — concept artwork.

## Security and limitations

The original unsanitized rendering path has been replaced by a sanitized HTML pipeline. Interactive HTML, inline styles, user-controlled IDs and external preview images are restricted. External images are represented as text; the bundled project logo remains available. The freeCodeCamp editor and preview IDs are retained, but the external certification script is no longer loaded automatically. Certification compatibility is not verified.

Drafts remain in browser storage, not a cloud account. Avoid storing sensitive text on shared devices. Clipboard access depends on browser permissions. Existing dependency versions are retained; run npm audit and browser security tests before production use. No live demo URL is listed until verified.

### Manual security checks

In a local browser, verify that script tags, event-handler attributes, javascript: links, iframe tags, and external image URLs do not execute or load in the preview. Verify ordinary Markdown headings, links, lists, tables and code blocks still render.
