<p align="center">
  <img src="icons/icon-192.png" width="96" alt="Meletra logo">
</p>

<h1 align="center">Meletra</h1>

<p align="center"><b>Practice that adds up.</b><br>
A study planner for high school students: your timetable, tasks, exams and grades in one place.</p>

<p align="center">
  <a href="https://YOUR-USERNAME.github.io/meletra/"><b>Open Meletra →</b></a>
</p>

---

Meletra takes its name from *Melete*, the Greek Muse of study and practice. It's built to be set up once for **your** school (your years, terms, subjects and bell times) and then opened every day to see what's on.

It installs like a normal app on iPhone, iPad, Android, Mac and Windows, works offline, and keeps everything on your own device.

![The Meletra dashboard](screenshots/dashboard.png)

## Contents

- [Getting started](#getting-started)
- [Features](#features)
- [Install it as an app](#install-it-as-an-app)
- [Your data and privacy](#your-data-and-privacy)
- [Updating the app (for the owner)](#updating-the-app-for-the-owner)
- [Under the hood](#under-the-hood)

---

## Getting started

1. Open the link above.
2. Tap **Get started**.
3. Answer a few quick questions, which take about a minute:

| Step | What you set |
|---|---|
| **Years** | Every year you want a planner for (Years 1–12), and which one you're in now |
| **Terms** | 2, 3 or 4 terms. Different years can have different numbers of terms, and each term can have its own length in weeks. Optional Week A / Week B labels |
| **Term dates** | The start of each term. Every week after it is worked out for you |
| **Subjects** | Your subjects for **each** year, named however you like. Copy them between years in one tap |
| **School day** | Your periods, recess and lunch with their times |
| **Study times** | When you study after school, how long each session is, and breaks in between |
| **Look** | One of 20 themes, with or without glass |

![Setup](screenshots/setup.png)

Everything you set here can be changed later in **Settings**.

---

## Features

### What's on today
The dashboard answers one question: *what should I do now?*

- **Study:** today's sessions in time order. Tick them off, or press **▶ Start** for a focus timer.
- **Tasks:** homework and tasks due this week. Overdue ones are flagged.
- **Exams coming up:** the next three weeks, with anything close shown in red.
- **At a glance:** sessions done this week, your study streak and your year average.
- **Pinned weeks:** keep any timetable week on the dashboard.
- **Grades by year:** your yearly average for every year. Pick a year to see each subject's weighted average against your goal.

### Timetable
A weekly grid built from your own school day and study times.

![Timetable](screenshots/timetable.png)

- Click an empty cell to add a study session, or mark a time as busy (sport, work, anything).
- Drag to move or swap sessions. Hold **Alt** to copy.
- Mark sessions **done** or **skipped**, add notes, or repeat a session every week.
- A clear divider separates the weekdays from the weekend, and a red line shows the time right now.
- **Copy to new week** duplicates a whole week in one click.
- A weekly summary shows the time planned per subject and how much is done.

### Tasks
Everything you need to do, grouped by subject.

- Add a **Task**, **Homework**, **Notes**, a **Notification** or anything else.
- Every item can have text and **attached files** (worksheets, photos, PDFs).
- Due dates with one-tap shortcuts (Today, Tomorrow, Next week), plus a study-notes link.
- A progress bar for the term.

### Exams
A page for every year, with every exam in one place.

![Exams](screenshots/exams.png)

- A big **Next exam** countdown.
- Each exam shows its date, week, time and how many days are left.
- Exams appear on your timetable and dashboard automatically.

### Grades
Marks for every subject, every term.

- **By term:** one term at a time. Press **＋ Add mark** next to a subject to log one mark.
- **By subject:** one subject across the whole year, with:
  - your **weighted average** against your **goal** (type any goal you like),
  - the **minimum mark you need** on your next test to reach your goal,
  - each term's mark at a glance.
- How much a mark is worth is optional. Leave it blank and every term counts equally.
- **Grades by year:** every mark for every year, averaged per subject and per year.

### Appearance
- **20 themes** in four groups: light, light + glass, dark and dark + glass.
- Accent colour, a colour for every subject, and the colours marks turn.
- Wallpapers or your own photo, with adjustable blur and glass.
- Fonts, text size, corner shape and spacing.
- **The app icon follows your theme.**
- **Study motivation:** off, Encouraging, or **Toxic** (brutally honest nudges that roast you into studying).

![Themes](screenshots/themes.png)

### Everyday extras
- **Quick add** for a session, task, grade or focus timer from anywhere.
- **Search** with **Ctrl K** / **⌘K** to jump to any page or action.
- A **focus timer** for any session, with a chime when time's up.
- A **welcome animation** every time you open the app.
- Undo after deleting or changing things.

---

## Install it as an app

| Device | How |
|---|---|
| **iPhone / iPad** | Open the link in **Safari** → tap **Share** → **Add to Home Screen** → **Add** |
| **Android** | Open the link in **Chrome** → tap **Install app** (or ⋮ → Install app) |
| **Mac / Windows** | Open the link in **Chrome** or **Edge** → click the install icon in the address bar. In Safari on Mac: **File → Add to Dock** |

Once installed it opens full screen, works offline, and updates itself when a new version is uploaded.

> **Tip:** pick your theme *before* you install. The home-screen icon takes the theme's colours.

---

## Your data and privacy

- **Everything stays on your device.** Your timetable, tasks, grades and files are saved in your browser's storage on that device. Nothing is sent to a server, and nobody else can see it.
- **Back up regularly:** Settings → Backup and data → **Download backup** saves a file you can restore on any device. (Attached files aren't included in the backup.)
- **Delete your profile any time:** Settings → Account → **Delete profile** permanently removes everything from that device.
- Deleting the app or clearing your browser's data also deletes your planner, so keep a backup.

Google sign-in and syncing between devices are planned for a future version.

---

## Updating the app (for the owner)

1. Open this repository on GitHub → **Add file → Upload files**.
2. Drag in the new `index.html` and `sw.js` (and any new folders, like `icons`).
3. Click **Commit changes** and wait for the green tick under the **Actions** tab.
4. Make sure the version at the top of `sw.js` has gone up (for example `meletra-v9` → `meletra-v10`). That's what tells everyone's installed app to update.

Everyone's data stays on their own devices, so updating never touches it.

---

## Under the hood

| File | What it does |
|---|---|
| `index.html` | The whole app in one file: HTML, CSS and JavaScript, no frameworks |
| `sw.js` | Service worker: offline support, updates, and the theme-matched app icon |
| `manifest.webmanifest` | App name, colours and icons, so it can be installed |
| `icons/` | App icons, plus `icons/themes/` with an icon set for every theme |
| `screenshots/` | The images in this README |

- Built as a **Progressive Web App (PWA)**, hosted free on **GitHub Pages**.
- Data is stored in `localStorage` and `IndexedDB`. Attached files are kept in IndexedDB.
- Works in any modern browser: Safari, Chrome, Edge and Firefox.

---

<p align="center"><sub>Meletra · study planner · made for students</sub></p>
