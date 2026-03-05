# Workout Tracker — Requirements

## Overview
A mobile-first web app for tracking weightlifting workouts. Fully client-side with device storage (localStorage). No backend, no authentication.

## Platform
- Primary target: iPhone / mobile browsers
- Secondary: Desktop browsers
- Tech: React + TypeScript + Vite + Tailwind CSS

---

## Core Requirements

### R1: Workout Templates
- Users can browse a library of **preconfigured workout templates** (e.g., Push Day, Pull Day, Legs).
- Users can **build custom workouts** by combining:
  - **Warm-up activities** — stretching, spin bike, treadmill, or custom (with duration in minutes)
  - **Main exercises** — selected from an exercise library
  - **Cool-down activities** — same options as warm-up
- Custom workouts are saved and appear alongside preconfigured ones.

### R2: Exercise Library
- A built-in library of common weightlifting exercises.
- Each exercise has: name, muscle group, and equipment type.
- Users select exercises from this library when building workouts.

### R3: Starting a Workout
- From the dashboard, the user can **quickly start a workout** by selecting a template.
- Starting a workout launches the **active workout flow**.

### R4: Active Workout — Guided Experience
- **Warm-up phase** (optional): Displays warm-up activities. User taps "Done" or "Skip" to proceed.
- **Main workout phase**: Displays all exercises. User can:
  - **Navigate freely** between exercises (reorder as needed).
  - **Log sets** for each exercise: weight (lbs/kg) and reps per set.
  - **Swap an exercise** mid-workout (e.g., if a machine is unavailable) — replaces it with another from the library.
- **Cool-down phase** (optional): Same format as warm-up.
- **Finish**: User taps "Finish Workout" to save the completed workout.

### R5: Workout Timer
- An **always-visible elapsed timer** starts when the workout begins.
- Displays continuously across all phases (warm-up, exercises, cool-down).
- Shows hours:minutes:seconds format.

### R6: Workout History
- Users can **view past workouts** in a list.
- Each entry shows: date, workout name, duration, and exercises performed.
- Tapping a workout shows full detail: every exercise with all logged sets (weight × reps).

### R7: Dashboard & Calendar
- The **dashboard** is the landing page.
- Displays a **calendar view** of the current month.
- Days where a workout was logged are **highlighted/colored**.
- Shows summary stats (e.g., workouts this week, this month).

### R8: Data Export
- Users can **export all data as JSON** at any time.
- Users can **import data from JSON** to restore.
- Users can **clear all data** (with confirmation).

### R9: Data Persistence
- All data stored in **localStorage**.
- Data persists across page refreshes and browser sessions.
- No server, no cloud sync.

### R10: Visual Design
- Dark theme, modern aesthetic.
- Clean typography (Inter font).
- Mobile-optimized touch targets and spacing.
- Bottom navigation on mobile.
- Smooth, polished feel.
