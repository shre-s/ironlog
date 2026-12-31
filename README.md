# IronLog

A workout logging PWA built with React. No backend, no account required — everything lives in your browser's localStorage.

**Live demo:** https://hungergains.netlify.app

---

## What it does

- Log workouts session by session, either freestyle or from a built-in program
- Track weight × reps with RIR and RPE, or **distance + time** (with pace), **reps + time**, or **time only**, per exercise
- Rest timer that starts when you tick a set, beeps, vibrates and flashes at zero, counts past zero, keeps the screen on, and records how long you actually rested
- 37 programs across 12 categories, including **HYROX** (8-week and 12-week plans, a beginner hybrid plan and official-format race simulations) and **tennis** (serve power, wrist and shoulder injury prevention, and the LTA's Baseline Warrior follow-along)
- Week-by-week programs with a "Week N of M" selector that tracks where you are
- HYROX 2026/27 race standards for every division, shown next to the matching exercises while you log
- 1,418 exercises with no duplicates, with illustrated how-to guides, target muscles and coaching tips for about 700 of them
- **3D guides** for 1,417 of them: a figure you can turn, in slow motion if you like, with a male or female body and the working muscles in red. Warm-up and cool-down routines play their exercises one after another. A guide you have opened also works offline
- A YouTube link on every exercise, or pin your own video to it
- View your history as a list or in calendar views (day / week / month / year) with volume heatmaps
- Automatically detect personal records using the Epley estimated 1RM formula
- Suggest progressive overload based on your last logged performance for each exercise
- Add custom exercises that save to your library and appear in future sessions; change their muscle group or delete them later
- Edit previously saved sessions
- Soft-delete sessions with a 5-second undo window; deleted sessions sit in a "Deleted Sessions" bin for 30 days before permanent removal
- Export a full JSON backup (sessions, custom exercises, PRs, settings, pinned videos and active program) or a CSV; importing a backup on another phone merges sessions, custom exercises and PRs and asks before using its settings; or use the QR export for quick cross-device transfer of recent sessions
- Nutrition tab: TDEE calculator, macro targets by goal, meal timing and supplement evidence tiers
- lb / kg display toggle
- Works offline after first load (service worker) and installs as a PWA on Android and iOS

---

## Tech

- React + Vite
- three.js for the 3D guides, loaded only when one is opened
- Pure CSS-in-JS (no UI library)
- localStorage for persistence
- Service worker for offline/PWA
- Deployed on Netlify

No server. No database. No tracking.

---

## Run locally

```bash
git clone https://github.com/shre-s/ironlog.git
cd ironlog
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

To test on your phone over local network:

```bash
npm run dev -- --host
```

Then open the Network URL shown in your terminal on your phone browser.

---

## Deploy

The `ironlog-deploy/` folder contains the built output ready to drop into Netlify, Vercel, or any static host.

To rebuild from source:

```bash
npm run build
```

---

## Why I built this

I got tired of logging workouts in notes apps and wanted something that understood RIR-based training. Built it as a side project to learn React properly and to have a tool I'd actually use. Programs are drawn from well-known free sources and evidence-based coaches, each credited in the app.

---

## Credits and data sources

- Exercise data by [RepDB](https://repdb.co) (repdb.co) — free tier, used in-app with attribution. Illustrations load from RepDB's CDN.
- Exercise library: [free-exercise-db](https://github.com/yuhonas/free-exercise-db) (public domain).
- 3D guides: bodies, motion format and player by [TalktoFit](https://github.com/cihataykas/talktofit-3d-exercises), gym machines by [gym3d](https://github.com/devteamdrew/gym3d), both MIT licensed. IronLog adds its own motions for exercises they don't have. Licence texts: `ironlog-deploy/public/3d/LICENSES.txt`.
- HYROX standards: official HYROX 2026/27 Singles rulebook.
- Programs credit their original authors in the app; free originals are linked from each program's details.

Exercise content is general information, not medical advice.

---

## Data privacy

All data stays on your device. There's no server, no analytics, no ads. If you clear your browser storage, your data is gone — use the JSON export to back up.
