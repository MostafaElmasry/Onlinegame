# ألعاب العائلة — Family Games (PWA)

Three family games in one installable, responsive Progressive Web App:

| Game | Path | Description |
|---|---|---|
| 🔍 اكتشف الخمسة / Spot the Five | `games/spot-the-five/` | Spot-the-difference race, 4 levels, mystery gift boxes, Top 10 per level (AR/EN) |
| 🧩 Family Buzzle | `games/family-buzzle/` | Connect-the-numbers path puzzle, 10 puzzles of rising difficulty |
| 🧮 امتحان المسائل الحسابية | `games/math-exam/` | Money word-problem exam, 3 age levels, step-by-step review |

## Features
- Installable on Android, iOS (Add to Home Screen), Windows/macOS (Chrome/Edge)
- Works offline after the first visit (service worker cache)
- Responsive layout, RTL Arabic + English launcher
- Floating 🏠 button in every game to return to the launcher
- No build step, no server code — plain static files

## Structure
```
index.html              Launcher (game picker, install button, language toggle)
manifest.webmanifest    PWA manifest (icons, shortcuts to each game)
sw.js                   Service worker (offline cache)
js/pwa.js               Shared: registers the SW + adds the home button in games
icons/                  App icons (192, 512, maskable, apple-touch, favicon)
games/<game>/index.html Each game, self-contained
```

## Deploy on GitHub Pages
1. Push to `main`.
2. Repo **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`**.
3. App URL: `https://mostafaelmasry.github.io/Onlinegame/`

## Releasing an update
Edit a game, then bump `VERSION` in `sw.js` (e.g. `v1.0.1`) so installed devices pick up the new files.

## Notes
- Scores/Top 10 are stored per device (`localStorage`). The shared online leaderboard in Spot the Five only works inside the Claude artifact; the PWA automatically falls back to local mode.
- Fonts load from Google Fonts and are cached for offline use after the first online visit.
