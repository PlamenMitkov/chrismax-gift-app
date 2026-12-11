# Christmas Celebration Gift App

A polished, offline-friendly holiday experience built with vanilla HTML, CSS, and JavaScript. Visitors can explore 30 festive gifts, draw from a deck of 40 wishes, track their progress, and share a favorite message.

## Why I Built It

I wanted to create a complete seasonal experience that felt thoughtful and premium without relying on a framework, backend, package dependencies, or external assets.

The result demonstrates how far browser-native technologies can go: accessible interactions, persistent state, responsive design, Canvas effects, and Web Audio synthesis in a lightweight static app.

## Features

- **30 interactive gifts** with unique titles, icons, wishes, affirmations, and visual themes
- **40-wish shuffle deck** that avoids repeating wishes within a cycle
- **Persistent progress** saved in `localStorage`
- **Surprise and reset controls** for quick discovery and replay
- **Accessible gift dialogs** with keyboard navigation and focus restoration
- **Copy-to-clipboard support** with a browser-compatible fallback
- **Optional synthesized music** and festive Canvas-based snow and confetti
- **Reduced-motion support** and responsive layouts for desktop and mobile
- **No network dependencies** or build step

## Built With

- Semantic HTML
- Modern CSS
- Vanilla JavaScript
- Canvas API
- Web Audio API
- Node.js for dependency-free smoke checks

## What It Demonstrates

- Building an interactive, stateful interface without frameworks
- Using browser APIs responsibly and progressively
- Handling persistence and invalid stored data defensively
- Designing keyboard-accessible dialogs and controls
- Creating visual effects with CSS and Canvas instead of downloaded assets
- Keeping an app private and usable when internet access is unavailable

## Run Locally

No installation or build process is required.

Open `index.html` directly in a modern browser, or start a small local server:

```powershell
py -m http.server 8000
```

Then visit `http://localhost:8000`.

> A local server is recommended for the most consistent clipboard behavior.

## Keyboard Support

| Action | Control |
| --- | --- |
| Navigate controls | `Tab` / `Shift+Tab` |
| Activate a gift or button | `Enter` or `Space` |
| Navigate an open gift | `Left Arrow` / `Right Arrow` |
| Close an open gift | `Escape` |

## Project Structure

| File | Purpose |
| --- | --- |
| `index.html` | Semantic application structure and UI controls |
| `style.css` | Layout, gift artwork, responsive styling, and motion preferences |
| `app.js` | Gift data, rendering, persistence, interactions, and browser effects |
| `smoke-check.js` | Dependency-free integrity and asset checks |

## Validation

Run the smoke check with Node.js 18 or newer:

```bash
node smoke-check.js
```

The check verifies unique UI IDs, valid application references, local-only assets, 30 gift entries, 40 random wishes, reduced-motion styling, and JavaScript parsing.

You can also check the script syntax directly:

```bash
node --check app.js
```

## Privacy

There is no account, analytics, backend, or network request. Gift progress remains in the current browser profile and can be cleared with **Rewrap All** or by clearing the site's browser data.
