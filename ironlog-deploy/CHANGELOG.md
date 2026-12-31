# Changelog

All notable changes to IronLog are documented here.  
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## [4.12.0] — 2026-12-30

### Added
- **3D guides.** The how-to of an exercise now starts with a 3D figure doing the movement in a loop, with the working muscles in red. Drag sideways to turn it, pause it, slow it down, or switch between a male and a female body (the app remembers which). 1,417 of the 1,418 built-in exercises have one. Standing Olympic Plate Hand Squeeze doesn't, because only the fingers move in it. Bodies, motion format and player come from TalktoFit and the gym machines from gym3d (both MIT licensed, credited under each guide and in the footer). Motions they didn't have were made for IronLog.
- **Routines play step by step.** The 8 warm-up, cool-down and circuit entries show the exercises they consist of one after another. Tap a step to go to it.
- **Watch on YouTube.** Every exercise, custom ones included, has a button that searches YouTube for how to do it. Pin a video to use your own link instead. Pinned videos are part of the JSON backup and are offered when you import one.
- **3D offline.** A guide is downloaded the first time you open it and kept on the phone, so it opens without a connection after that. The app itself still loads without any of the 3D files. All of them together are about 100 MB.

### Changed
- **Guides for more exercises.** The ⓘ and how-to buttons now appear on every exercise. About 700 have written steps; the others show the 3D guide and the video button.

### Fixed
- **Reverse Wrist Curl** is the barbell version but showed dumbbell steps and pictures. It now has barbell steps.
- **The top menu was wider than the screen** on phones, which made the page slightly wider than it should be. It now fits from 360 px up.

---

## [4.11.0] — 2026-12-30

### Changed
- **Exercise list tidied.** 72 duplicate entries are gone from the built-in list. These were the same exercise stored twice with a plural, a hyphen, other wording or the equipment left out of one name: Rack Pull / Rack Pulls, Push-Up / Pushups, Single Arm / One-Arm Dumbbell Row, Deadlift / Barbell Deadlift and so on. Where you had logged both names, the one you logged more stays. An entry that absorbed a duplicate also takes over that duplicate's guide if it had none of its own.
- **Your names for built-in exercises.** Exercises you had created yourself that were already in the list are now the built-in entry under your name, so they get its guide: DB pullover, DB incline press, DB incline curl, Cable fly, Cable fly low to high, Cable fly high to low, Inner thigh and Outer thigh. DB pullover keeps your back muscle group.
- **Clearer names:** Seated Concentration Curl, Seated Cable Chest Press, Seated One-Arm Dumbbell Triceps Extension, Kneeling Rope Crunch and Kettlebell Goblet Squat.
- **Triceps extensions: one entry for each version.** Lying versions are skull crushers: Barbell Skull Crusher, EZ Bar Skull Crusher, Two-Dumbbell Skull Crusher and Single-Dumbbell Skull Crusher. Seated and standing versions are overhead extensions: Seated or Standing Single-Dumbbell, Two-Dumbbell and Barbell Overhead Extension. Nine entries that were other names for these are merged into them. Seated Two-Dumbbell Overhead Extension and Seated Barbell Overhead Extension are new, with their own how-to steps, and the standing versions' steps now say to stand. One-arm, cable, kettlebell, band, incline and decline versions are unchanged. With these, the built-in list goes from 1,497 to 1,418 exercises.

### Fixed
- **One exercise logged under several names.** The first time the app opens after the update, it moves your history to the name that stays. That covers names typed by hand and typos ("Dumbell incline press", "Iso lateral incline presa", "Cable Flys upper chest"), capital letters ("Bayesian Cable curl") and duplicates of built-in exercises. Sessions, PRs (the higher record wins), a workout in progress and deleted sessions all move, and a message says how many names were merged. It runs once. Exercises you've logged in the same session stay separate, such as Lat pulley and Lat Pulldown.
- **Your April 26 step-ups**, done with dumbbells, are now Dumbbell Step Up, and so is the PR from that day. Step Up stays for the bodyweight version.
- **Your DB tricep extension** (21 sessions, always lying on a bench with a dumbbell in each hand) is now Two-Dumbbell Skull Crusher. Your DB Skull Crusher (Mar 2), Lying DB tricep extension (Mar 7) and the Dec 25 entry logged as Dumbbell Overhead Tricep Extension join it, and its PR (20 lb × 12) carries over.
- **Importing an older backup** puts its sessions, custom exercises and PRs under the new names too.
- **Built-in programs** that used a merged entry now show the one that stays. For example, PHUL's Upper Hypertrophy day shows Dumbbell Bench Press.

---

## [4.10.1] — 2026-12-27

### Added
- **Backups carry everything needed to move phones.** History → ⬇ JSON now saves your custom exercises (with muscle groups), PRs, settings (kg/lb, rest timer, HYROX division) and active program along with your sessions. Importing merges sessions, custom exercises and PRs (a custom exercise named like a built-in one is skipped, since the built-in is already in the list). If the backup's settings or active program differ from this phone's, a dialog lists each one next to this phone's value, all ticked, and you choose which to use. The active program comes back on the same week, since its start date travels with it. Older versions of the app can still import these files; they just read the sessions.
- **Edit or delete custom exercises.** In the exercise picker, a new "custom" chip lists all your custom exercises, and the ✎ button next to one lets you change its muscle group or delete it. Deleting asks first and only removes it from the list: past sessions keep it with all their sets.

### Fixed
- **Custom exercises went missing after importing a backup.** Backups only held sessions, so custom exercises didn't come across, even though their sets did ("Last:" history matches by name). Importing a backup made before this version now rebuilds them from its sessions: every exercise logged since v4.9 keeps its ID, and custom IDs start with `custom_`. Each comes back under the name you logged it under most often, with its logging type (reps, time or distance), but without a muscle group, which sessions don't store; it shows as "no muscle group" until you set one or import a newer backup that has it. Exercises you've already re-added are kept as they are. Custom exercises last used before v4.9, and custom exercises named like a built-in one, aren't rebuilt.
- **PRs ignored imported sessions.** Importing never updated your PR records, so the Dashboard's Top PRs and the 🏆 New PR alert only knew the lifts logged on the new phone, and the alert could fire for weights below your real best. Importing now rebuilds PRs from your whole history, without alerts, keeping the higher record from either phone.
- **Importing a file whose sessions are already on the phone** now still adds its custom exercises, PRs and settings, instead of stopping at "No new sessions to import".
- **One-time repair.** The first time the app opens after the update, it rebuilds missing custom exercises from the sessions already on the phone and rebuilds PRs, so a phone that imported an older backup is fixed without importing again.
- **History showed imported sessions above newer ones.** Importing a backup put the imported sessions in front of the ones already on the phone instead of sorting them by date, and History lists sessions in the order they're stored. So after switching phones, logging a couple of workouts and then importing the old phone's backup, the old sessions sat at the top of History and the newest ones at the bottom. Sessions are now kept newest first by the time they were logged whenever the list changes: saving, importing, undoing a delete or restoring a deleted session. The Dashboard's Recent Sessions had the same problem and is fixed too.
- **Lists already out of order fix themselves.** The first time the app opens after the update, it sorts your saved sessions and saves them back in order.
- **Undoing a delete** now puts the session back at its own date instead of at the top of History.

---

## [4.10.0] — 2026-12-09

### Added
- **Rest timer alerts.** At zero you get three beeps, a vibration (Android) and a brief red flash across the screen, with a softer beep and buzz 10 seconds before. The timer then keeps counting past zero in red (−0:23) with a big ▶ Go button, so you can see how long ago your rest ended.
- **Auto-start on ✓.** Ticking a set starts the rest the program prescribes (90 sec, 2 min…; for ranges like 3–5 min it uses the low end). Weight exercises with no prescribed rest get 90 seconds; timed or distance work with no prescription, and rests marked "—", start nothing. Unticking a set cancels its timer.
- **−15 / +30 / Skip** while the timer runs.
- **Keeps the screen on** while you rest, released when you tap Go or Skip, or 15 minutes past zero.
- **Rest tracking.** Each ticked set records when you finished it. On save, the rest after each set is stored: measured to your Go/Skip tap when you use it, otherwise up to your next ✓ (shown with "~", since it includes that set). History shows "⏱ Rest 1:36 · ~2:05" under each exercise; the CSV export has `rest_s` and `rest_approx` columns.
- **Rest Timer settings** on the Log screen: Auto-start, Sound, Vibrate, 10s warning and Keep screen on (saved on the device), plus 🔔 Test alert to check volume and vibration.

### Changed
- The timer is calculated from the clock instead of counting down one second at a time, so it stays correct after the screen sleeps or you switch apps. It now lives at app level: it keeps running when you change tabs and survives a reload.
- The timer is now a bar at the bottom of the screen instead of a small box at the top right.
- The 60/90/120 buttons are hidden when editing a past session, and editing never starts a timer.

### Notes
- A web app can't alert you while the phone is locked or another app is in front, which is why the screen stays on during rest. The beeps are short sounds; use 🔔 Test alert with your music playing to check you can hear them.

---

## [4.9.1] — 2026-10-31

### Fixed
- **Weights typed in kg mode were saved as pounds.** The weight box saved the number exactly as typed, but the app treats every stored weight as pounds. So in kg mode, 100 kg × 5 was recorded as 100 lb and shown afterwards as 45.25 kg; PRs, volume and next-weight suggestions were all about 2.2× too light. The logger now converts kg entries to pounds when you save, so storage stays in one unit and the lb/kg button is purely a display choice. Applies to the weight column in every logging mode (including loads for sleds, carries and wall balls).
- **Editing in kg mode showed pound numbers under a "kg" label.** The edit screen now shows saved weights in the current unit. Weights you don't change are written back exactly as they were, so re-saving an edit never rounds them.
- **Switching lb/kg mid-workout** now converts the numbers already typed to match the new label. The app keeps the value you actually typed, so switching back and forth doesn't change it. Unsaved drafts restored after a switch are converted the same way.

### Note
- Sets logged in kg mode before this version are still stored too light, and the app can't find them automatically because it never recorded which unit was on. If you logged any, open those sessions in Edit and retype the weights.

---

## [4.9.0] — 2026-10-31

### Fixed
- **Program exercises showed raw IDs (e.g. `bench_press`) in every program.** The v4.7.0 library swap left all 547 exercise references in the 29 programs pointing at IDs that no longer existed, so program details and logged sessions showed internal IDs instead of names. Every reference now resolves to a library exercise (1,062 references across 37 programs, checked at build time).
- **Saved history renamed (one-time, automatic).** On first launch of v4.9.0, exercises saved under raw IDs by v4.7/v4.8 program workouts are renamed to their proper names (e.g. `squat` → Barbell Back Squat) in sessions, deleted sessions and any unsaved draft. Only sessions logged from a program workout are touched; names you typed yourself are left alone. Guarded by the `il_migr_v49` flag so it runs once.
- **Personal records were never saved.** `saveSession` treated the object returned by `detectNewPRs` as an array, so PRs were silently dropped (no toast, nothing stored). Fixed; the migration also rebuilds PRs from your full history, so the Dashboard's PR card fills in immediately. PR toasts now respect the lb/kg setting.
- **Saving an edited session threw an error** (`clearDraft is not a function`) because the edit screen has no draft handlers. Fixed.
- **Editing a session changed its program** to whatever program was active at the time of the edit. The original program and week are now kept.
- **Inline how-to never appeared for added exercises.** Exercises added from the picker or loaded from a program didn't carry their library ID, so the "how to ▾" link and ⓘ guide never showed in the logger. Fixed.
- The target line no longer shows an empty "(RPE )" or a bare "· rest" when a program leaves those fields blank.
- Calendar session cards labelled volume as "kg" even though values are stored in lb; they now follow the lb/kg toggle.

### Added
- **Time and distance logging.** Each exercise card has a mode chip that cycles **W×R → Dist → Reps+T → Time**:
  - *Dist:* metres + time, with pace shown automatically (/km for running and bikes, /500 m for SkiErg and rowing).
  - *Reps+T:* reps + time (e.g. 100 wall balls for time).
  - *Time:* a single time field (planks, holds, timed circuits).
  - "+ weight" adds a load column in any of these modes (sleds, carries, sandbag, wall ball).
  - Time entry works with the phone's number pad: type `435` for 4:35, `2000` for 20:00, or type `m:ss` directly.
  - Program targets prefill as placeholders (e.g. 1000 m, 0:30). Ticking ✓ on a set without typing saves the target distance or time.
  - The mode is chosen automatically from the exercise and the program's target (runs, rows, carries and sleds → Dist; holds, stretches and "30 s" targets → Time; wall balls → Reps+T).
  - History chips, the "Last:" chip, the previous-sets modal and CSV export all show distance/time sets. PRs only count weight × reps sets.
- **HYROX program category** (4 free programs):
  - *HYROX 8-Week Race Prep* (Trainero) — 8 distinct weeks: intervals, strength, station work, mini/half sims, tempo/long runs, taper.
  - *HYROX 12-Week Plan* (PureGym, PT Andrea Marshall) — four 4-week templates run three times; week 12 deloads and drops the Friday sim.
  - *Beginner Hybrid Athlete* (StrengthLog) — week 1 sessions plus phase-by-phase progression guidance.
  - *HYROX Race Simulations* — full sim and front/back half sims in official race order, logged split by split.
  - **Race standards card** with the official 2026/27 Singles loads for Women Open/Pro and Men Open/Pro (sleds incl. sled, farmers carry per hand, sandbag, wall ball weight and target height) and the 2026/27 rule changes. Pick your division once; the logger then shows "🏁 Race (division): load" under sled push/pull, farmers carry, sandbag lunges, wall balls, SkiErg, rowing and burpee broad jumps.
  - New exercises: 1 km run, interval/easy/tempo/long runs, burpee broad jump, sandbag lunges and the PureGym circuit moves. New picker categories: **hyrox**, **cardio**, **mobility**.
- **Week-by-week programs.** Programs can now change week to week (`weekPlan`). Program details and the logger have a ‹ Week N of M › selector that opens on your current week. The session name includes the week, and the week is saved with the session. "Start at Week N" lets you join a plan mid-way. The Dashboard shows "Week N of M" plus that week's focus.
- **Tennis additions** (all free):
  - *6-Week Serve Power* — the band + medicine-ball protocol from Fernandez-Fernandez, Ellenbecker et al. (J Sports Sci Med, 2013).
  - *USTA Wrist Injury Prevention* — Todd Ellenbecker's wrist routine.
  - *Thrower's Ten Shoulder Program* — the classic rotator-cuff/scapular program used in tennis rehab.
  - *LTA Baseline Warrior* — the LTA's free follow-along session (warm-up, three "gears" of shadow swings, 30 s on / 20 s bounce circuit, cool-down), with a **▶ Watch on YouTube** link in program details and in the logger.
- **RepDB free tier.** 417 new exercises (1,497 total) and richer how-to content for 699 exercises: illustrations, primary muscles, difficulty, step-by-step instructions and coaching tips in the ⓘ modal and the inline how-to. Images load from RepDB's CDN (nothing extra to deploy). Attribution "Exercise data by RepDB (repdb.co)" appears in the new credits footer and in each RepDB guide, as the RepDB licence requires.
- **Source links.** Program details now show Progression, Equipment and Source (none of these were visible before), with "🔗 Original source" links for the 21 programs that have a free original write-up. Programs based on paid products, or compiled by IronLog, keep a text credit only.
- Credits footer with the app version (IronLog v4.9.0), so you can confirm which build is live.
- Old v4.7.0 program IDs (`pullup_bw`, `dip_bw`, `cable_row`…) are also mapped, so sessions logged on v4.7.0 are renamed too. Added Bayesian Cable Curl to the library for one of them.

### Changed
- The three original tennis programs are now credited as "Compiled by IronLog…" rather than implying an external source.
- Exercise search shows up to 30 results (was 14).
- **CSV export:** new `mode`, `distance_m` and `time` columns. The weight column is now labelled `weight_lb`; values were always stored in pounds, so the old `weight_kg` label was wrong. Text fields are properly quoted.
- Recommendation engine has a "🏃 Hyrox" goal.

### Known issue (unchanged from earlier versions)
- Weights typed while the app is in **kg** mode are stored as if they were pounds and then converted for display. Keep the app in lb while logging until this is fixed.

---

## [4.8.0] — 2026-03-23

### Added
- **Programs library: 10 → 29 programs across 11 categories** — every gold-standard free program recommended by the strength training community:
  - *Beginner Strength:* StrongLifts 5×5, GZCLP (Cody LeFever), Reddit Basic Beginner Routine
  - *Push/Pull/Legs:* Reddit PPL 6-day (Metallicadpa), Coolcicada PPL 3-day, Dr. Swole PPLUL 5-day
  - *Upper/Lower:* PHUL 4-day (Brandon Campbell), Greg Nuckols Beginner (Stronger By Science), nSuns 5/3/1 LP
  - *5/3/1 Variants:* 5/3/1 for Beginners, 5/3/1 Boring But Big, 5/3/1 Building the Monolith (Jim Wendler)
  - *Powerbuilding:* PHAT 5-day (Dr. Layne Norton), Strong Curves (Bret Contreras), Deep Water Beginner (Jon Anderson)
  - *Jeff Nippard:* Essentials 2x, Essentials 3x, Upper/Lower 4x, Pure Bodybuilding Ph.2
  - *Athlean-X:* Athletic 5-day (Jeff Cavaliere)
  - *RP Strength:* Hypertrophy 4x, RP Strength 3x (Dr. Mike Israetel)
  - *Calisthenics:* Foundation 3x (r/bodyweightfitness RR), Intermediate 4-day
  - *Home Gym:* Dumbbell-Only Full Body 3-day, Barbell Home Gym 3-day
  - *Tennis:* Foundation 2x, Performance 4x, Elite 6x (unchanged)
- Every program includes: full description, source attribution, progression scheme, equipment requirements, weekly schedule, and expandable day-by-day workout breakdown with exercises, sets, reps, rest, and notes.
- **Recommendation engine updated** — now recommends across all 11 categories with 7 goal options: Strength, Muscle, PPL, Athletic, Bodyweight, Home Gym, Tennis.

- **Nutrition tab — full rebuild based on Helms / Nuckols / Israetel:**
  - **TDEE Calculator** using Mifflin-St Jeor BMR formula (the most accurate general-population formula) with 5 activity multipliers. Replaces the previous fixed `wKg × 35` approximation that ignored activity level entirely.
  - **4 goals:** Lean Bulk, Cut/Fat Loss, Maintenance/Recomp, Aggressive Cut — each with science-sourced calorie and macro targets.
  - **Macro breakdown** with visual progress bars: protein (Helms 0.8–1.2g/lb by goal), fat (15–30% by goal), carbs (remainder).
  - **Meal timing section** with evidence-based guidance (protein per meal threshold, post-workout window, casein before sleep).
  - **Supplement tiers tab** — Tier 1 (strong evidence: creatine, whey, caffeine), Tier 2 (moderate: Vitamin D3, omega-3, magnesium), Tier 3 (weak/situational: beta-alanine, citrulline, BCAAs). Evidence quality noted for each.
  - **10 Principles tab** — ranked by impact, sourced from Eric Helms' Muscle & Strength Pyramid, Greg Nuckols / Stronger By Science, and Dr. Mike Israetel / Renaissance Diet 2.0.
  - Source attribution shown under each goal's macro breakdown.

---

## [4.7.0] — 2026-03-23

### Added
- **Exercise library expanded to 1,022 exercises (Change 7):** Merged a hand-curated list of 372 exercises with the full yuhonas/free-exercise-db public domain dataset (873 exercises). After deduplication, the library covers 9 muscle group categories (chest, back, shoulders, legs, glutes, arms, core, athletic, calisthenics) with consistent equipment and category tagging.
- **Exercise instructions (Change 7):** 731 exercises now include step-by-step how-to instructions sourced from the free-exercise-db dataset. Instructions include exercise level (beginner/intermediate/expert).
- **ⓘ instruction modal in exercise picker (Change 7A):** A circular ⓘ button appears next to any exercise in the search/category picker that has instructions. Tapping it opens a bottom-sheet modal showing numbered steps and the exercise level. Tapping the backdrop or Close dismisses it.
- **Inline instruction expand in active session (Change 7B):** Each exercise card in the active logger shows a "how to ▾" link if instructions exist. Tapping expands an inline panel below the exercise name with numbered steps. Tap "hide how-to" to collapse. Stays in context while logging sets.
- **lb/kg unit toggle (Change 3):** A pill button in the app header switches between lb and kg. Preference is persisted to `il_unit` in localStorage. All weight displays throughout the app (logger, history, dashboard, PRs, calendar, session detail) update instantly. Canonical storage unit is lb — conversion to kg applies at display time only with no data mutation.
- **Previous session sets modal (Change 4):** The progressive overload suggestion chip now includes a "see all sets" link. Tapping it opens a bottom-sheet modal showing every set from the last time that exercise was logged, including weight, reps, RIR, and RPE. Respects the current lb/kg unit setting.
- **Cancel session button + confirmation (Change 6):** A "✕ Cancel Session" button appears below the Save Session button once exercises have been added. Tapping shows a confirmation modal ("Your progress will not be saved") with Keep Going / Yes Cancel options. Confirming clears the draft, resets logger state, and navigates to the Dashboard.

### Fixed
- **Blank white screen after discarding draft (Change 5):** When a user tapped "Discard" on the unsaved session banner, the app rendered a blank screen. Root cause: the auto-save effect immediately wrote a new blank draft, which triggered a re-render loop leaving the logger in an invalid state. Fixed by (a) guarding the auto-save effect to not write when mode is null and session is empty, and (b) explicitly resetting all logger state (mode, exercises, name, sessionNotes, selW) on discard.

### Changed
- All "kg" unit labels throughout the app now respect the selected unit preference.
- CSV export column header remains `weight_kg` for data integrity (values are stored in lb, header preserved for schema compatibility).

---

## [4.6.1] — 2026-03-16

### Fixed
- **Exercise remove confirmation missing from logger:** The ✕ button on individual exercise cards in the logger was calling `remEx` directly without any confirmation, inconsistent with the session-level delete modal added in v4.6.0. Tapping ✕ now shows an inline confirmation inside the exercise card — "Remove [exercise name] from this session?" with Cancel and Yes, Remove buttons. Implemented as inline UI rather than a full-screen overlay to keep the interaction local to the card.

---

## [4.6.0] — 2026-03-14

### Added
- **Delete confirmation modal (Change 1):** Tapping × on a session card in History now opens a centred modal showing the session name, a reminder that the session moves to Deleted Sessions for 30 days, and two buttons — "Cancel" and "Yes, Delete". Backdrop tap also dismisses. Prevents accidental deletions.
- **Rename individual exercises (Change 2):** Each exercise card in the logger (both new session and edit mode) now shows a small ✏️ pencil icon next to the exercise name. Tapping it replaces the name with an inline input, auto-focused, pre-filled with the current name. Enter or blur commits if non-empty. Empty name shows an inline red validation hint "Exercise name can't be empty" and keeps the input open. Escape reverts to the original name. Rename flows through the existing save handler naturally.
- **Expand deleted sessions inline (Change 3):** Deleted session cards in the Deleted Sessions section now have a ▼ chevron and are tappable to expand inline. Expanded view shows the full `SessionDetail` — all exercises, sets, reps, weights, RIR, RPE, and session notes — consistent with how History list cards expand. Restore and Delete Forever buttons remain at the bottom of each card.

---

## [4.5.0] — 2026-03-08

### Fixed
- **Dashboard nudge showing wrong day:** "You trained today 🔥" was appearing when the user had actually trained the previous calendar day. The bug was caused by comparing raw millisecond elapsed time (dividing by 86,400,000 and flooring) rather than calendar dates. Training at 11:30 PM and checking the dashboard at 8 AM the next morning produces only ~8.5 hours elapsed — which floors to 0, incorrectly matching "today". Fixed by stripping both timestamps to midnight before comparing, so the result always reflects calendar days regardless of time-of-day.

---

## [4.4.0] — 2026-03-08

### Changed
- **New logo — C4 wordmark design:** Replaced the 🔩 emoji + plain text logo with a refined text-only wordmark. "IRON" in white Black Ops One typeface, "LOG" in amber, with a left-anchored amber gradient underline beneath. Black Ops One font loaded via Google Fonts in `index.html`.

---

## [4.3.0] — 2026-03-08

### Fixed
- **Quick successive deletes losing sessions:** Deleting two sessions in quick succession caused only the last-deleted session to appear in Deleted Sessions — the first was silently lost. Root cause was a stale closure inside `delSession`: both undo timers captured the same empty `deletedSessions` array at call time, so when they fired after 5 seconds each wrote `[session]` independently, with the second overwriting the first. Fixed by using functional state updaters (`setDeletedSessions(prev => ...)`) inside `doCommit` and `doUndo` so they always read current state at the time the timer fires, not the captured value.
- **Restored sessions appearing at wrong position in History:** Restoring a deleted session always placed it at the top of the list regardless of its original date. Fixed by sorting the restored sessions array by date descending after insertion, consistent with how the rest of the list is ordered.

---

## [4.2.0] — 2026-03-08

### Fixed
- **Critical crash: white screen when adding an exercise to a session.** Three helper functions were referenced by incorrect names in the WorkoutLogger render and in the session save handler — `getLastPerformance` (correct: `getLastExData`), `suggestWeight` (correct: `nextWeight`), and `checkNewPRs` (correct: `detectNewPRs`). All three caused `ReferenceError` crashes at runtime. The progressive overload suggestions, PR detection on save, and exercise logging were all broken as a result. This has been present since v4.0.0 but only became visible once the correct build was deployed to Netlify.

---

## [4.1.0] — 2026-03-08

### Fixed
- Expanded session card in History List view now collapses automatically when navigating away to another tab — previously the expanded state persisted across tab switches

### Added
- **Draft auto-save (Option A):** Logger state is continuously written to `il_draft` in localStorage as the user types. On next app open, if an unsaved session is detected, a recovery banner appears at the top of the Log tab showing the workout name, exercise count, and last-saved timestamp. User can restore or discard. Draft is cleared on successful save.
- **Browser close warning (Option B):** If exercises have been entered and the user tries to close the browser tab or navigate away entirely, a native browser confirmation dialog is shown. Note: iOS Safari may suppress this dialog — Option A covers those cases.
- **Logger state survives tab switching (Option C):** Logger mode, exercise list, session name, and notes are now held in root state. Tapping away to another tab mid-session and returning to Log preserves everything exactly as left.

---

## [4.0.0] — 2026-03-08

### Added
- **Dashboard navigation:** Total Sessions card navigates to History → List → All filter. This Week card navigates to History → Calendar → Week view. Recent session rows are tappable and open the selected session pre-expanded in History List view.
- **Soft delete with undo:** Deleting a session from History shows a 5-second undo toast. After expiry, session moves to `il_deleted` storage with a timestamp rather than being permanently removed.
- **Deleted Sessions section:** Collapsible section at the bottom of History tab showing soft-deleted sessions with days-until-expiry indicator. Per-item Restore and Delete Forever (with inline confirmation). Sessions auto-purge after 30 days on app load.
- **Edit saved sessions:** Pencil icon on every History list card opens the logger pre-filled with that session's data. Save Changes overwrites the original by ID.
- **Session notes:** Free-text notes field added to the logger. Preview shown in collapsed History list cards; full text shown in expanded detail view.
- **Custom exercises saved to library:** Typing a custom exercise name and tapping Add reveals an inline muscle group picker. On confirm, the exercise is saved to `il_custom_ex` and appears across all future sessions with a purple "custom" badge.
- **Personal Records tracking:** Every session save scans for new Epley estimated 1RM records by exercise. New PRs fire a toast notification. Top 5 PRs displayed on Dashboard.
- **Progressive overload suggestions:** When an exercise is added to the logger, the app looks up the last logged performance and shows a dismissible suggestion chip (e.g. "Last: 80kg × 8 → try 82.5kg"). Compound lifts use 2.5kg increments, isolation lifts use 1kg.
- **Dashboard stats:** Current and longest training streaks, total all-time volume, this week vs last week session count, most trained muscle group, days-since-last-workout nudge after 2+ rest days.
- **Import / Export / QR:** History header now includes JSON export, CSV export, QR code export (last 30 days, via api.qrserver.com), and JSON file import with union-by-ID merge to prevent duplicates.

### Changed
- Dashboard replaced static placeholder stats with live computed data from session history.
- `main.jsx` updated to import from `./App` instead of `./IronLog`. Stale `IronLog.jsx` removed from `src/`.

### Storage keys added
- `il_deleted` — soft-deleted sessions with `deletedAt` timestamp
- `il_custom_ex` — user-defined exercises with name, category, and metadata
- `il_prs` — personal records keyed by exercise name with weight, reps, e1RM, and date
- `il_draft` — in-progress logger session for crash recovery

---

## [3.0.0] — 2026-03-07

### Added
- **Calendar views:** History tab now has a List / Calendar toggle. Calendar offers Day, Week, Month, and Year views.
- **Heatmap:** Amber intensity heatmap across all calendar views based on session volume. Today outlined in green.
- **Session detail popovers:** Tapping any trained day in calendar views opens a workout detail panel (inline for Day, popover for Week/Month, bottom sheet for Year).
- **Workout detail component:** Shared `SessionDetail` component used across all views showing exercises, sets, weight × reps, RIR, and RPE.
- **Export:** JSON and CSV export buttons added to History header.
- **PWA:** App configured as a Progressive Web App with offline support via vite-plugin-pwa. Installable to home screen on iOS and Android.

### Changed
- History tab redesigned with List/Calendar mode toggle.
- Session cards in List view now expand inline to show full workout detail.

---

## [2.0.0] — 2026-03-06

### Added
- **10 science-based programs:** Tennis Foundation (2x), Tennis Performance (4x), Tennis Elite (6x PPL), Nippard Essentials (2x and 3x), Nippard Upper/Lower (4x), Athlean-X Combination (5x), RP Hypertrophy (4x), Calisthenics Foundation (3x).
- **Program browser:** Filter by category and days/week. Program recommendation engine based on availability and goal.
- **Program detail view:** Full workout breakdown with exercise targets, sets, reps, RIR, RPE, rest periods, and coaching notes.
- **RIR integration:** RIR (Reps in Reserve) displayed as the primary intensity metric throughout the logger and program views, with RPE shown as secondary.
- **Rest timer:** Inline rest timer in the logger with presets (60s, 90s, 120s, 180s) and a fixed floating display. Skip button.
- **Nutrition tab:** Macro calculator based on Jeff Nippard's Pure Bodybuilding Nutrition principles. Bulk / Maintenance / Cut phases with protein, fat, and carb targets computed from bodyweight. Supplement guide and key principles.
- **226 exercises** across chest, back, shoulders, legs, glutes, arms, core, athletic, and calisthenics categories.

### Changed
- Logger updated to support program workout loading — selecting a program workout pre-populates exercises, sets, targets, and coaching notes.
- Home tab updated to show active program card with direct link to Log.

---

## [1.0.0] — 2026-03-05

### Added
- Initial release.
- **Workout logger:** Free-form session logging with exercise search by category, custom exercise entry, set/rep/weight/RIR/RPE tracking per set, set completion toggle.
- **History tab:** Chronological list of saved sessions with expandable detail view. Filter by All / Program / Free.
- **Dashboard:** Total sessions, this week count, active program indicator, recent sessions list, quick action buttons.
- **localStorage persistence:** All session data stored locally under `il_sessions`. No account or server required.
- **Responsive layout:** Mobile-first design, works in browser and as installed PWA.

---
