# ألعاب العائلة — Family Games (PWA)

Three family games in one installable, responsive Progressive Web App:

| Game | Path | Description |
|---|---|---|
| 🔍 اكتشف الخمسة / Spot the Five | `games/spot-the-five/` | Spot-the-difference race, 4 levels, mystery gift boxes, Top 10 per level (AR/EN) |
| 🧩 Family Buzzle | `games/family-buzzle/` | Connect-the-numbers path puzzle: 40 puzzles in 4 packs (Easy/Medium/Hard/Twists), stars, daily puzzle, hints, blocked squares, portals, one-way arrows, sounds |
| 🧮 امتحان المسائل الحسابية | `games/math-exam/` | Money word-problem exam, 3 age levels, step-by-step review |

## Features
- Installable on Android, iOS (Add to Home Screen), Windows/macOS (Chrome/Edge)
- Works offline after the first visit (service worker cache)
- Responsive layout, Arabic (RTL) + English in the launcher and all three games — one shared language choice
- Floating 🏠 button in every game to return to the launcher
- No build step, no server code — plain static files

## Structure
```
index.html              Launcher (game picker, install button, language toggle)
manifest.webmanifest    PWA manifest (icons, shortcuts to each game)
sw.js                   Service worker (offline cache)
js/pwa.js               Shared: registers the SW + adds the home button in games
icons/                  App icons (192, 512, maskable, apple-touch, favicon)
fonts/                  Self-hosted fonts (Cairo, Nunito, Baloo 2, Baloo Bhaijaan 2 — SIL OFL 1.1)
games/<game>/index.html Each game, self-contained
```

## Deploy on GitHub Pages
1. Push to `main`.
2. Repo **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`**.
3. App URL: `https://mostafaelmasry.github.io/Onlinegame/`

## Releasing an update
Just push. Installed devices revalidate their offline copy each time the app is opened online, so they pick up changes automatically. Bump `VERSION` in `sw.js` only when you add or remove files in its `PRECACHE` list.

## Notes
- Family Buzzle saves progress, stars and today's daily-puzzle times per player name on the device (`localStorage` key `familyBuzzle-v2`). All puzzles are generated from fixed seeds, so every device gets the same ones.
- Scores/Top 10 are stored per device (`localStorage`). The shared online leaderboard in Spot the Five only works inside the Claude artifact; the PWA automatically falls back to local mode.
- Fonts are bundled in `fonts/` (no Google Fonts request), so the app makes no third-party requests and works offline from the first visit.
