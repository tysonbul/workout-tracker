# Workout Tracker

A mobile-first web app for tracking weightlifting workouts. Fully client-side with no backend — all data is stored in your browser's localStorage.

## Features

- **Dashboard** with calendar view highlighting workout days and quick-start buttons
- **Preset workouts** (Push, Pull, Legs, Upper Body) ready to go out of the box
- **Custom workout builder** — combine warm-ups, exercises, and cool-downs
- **Guided workout flow** — optional warm-up, freely navigate between exercises, optional cool-down
- **Per-set logging** — track weight and reps for each set
- **Swap exercises** mid-workout if equipment is unavailable
- **Always-visible timer** from workout start
- **Workout history** with full set-by-set detail
- **Data export/import** as JSON for backups
- 44 built-in exercises across 7 muscle groups

## Tech Stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Lucide React (icons)
- localStorage (persistence)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173/workout-tracker/](http://localhost:5173/workout-tracker/) in your browser.

## Build

```bash
npm run build
npm run preview
```
