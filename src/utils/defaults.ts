import type { Exercise, WorkoutTemplate } from '../types'

export const DEFAULT_EXERCISES: Exercise[] = [
  // Chest
  { id: 'ex-bench-press', name: 'Bench Press', muscleGroup: 'chest', equipment: 'barbell' },
  { id: 'ex-incline-bench', name: 'Incline Bench Press', muscleGroup: 'chest', equipment: 'barbell' },
  { id: 'ex-db-bench', name: 'Dumbbell Bench Press', muscleGroup: 'chest', equipment: 'dumbbell' },
  { id: 'ex-db-fly', name: 'Dumbbell Fly', muscleGroup: 'chest', equipment: 'dumbbell' },
  { id: 'ex-cable-fly', name: 'Cable Fly', muscleGroup: 'chest', equipment: 'cable' },
  { id: 'ex-chest-press', name: 'Chest Press Machine', muscleGroup: 'chest', equipment: 'machine' },
  { id: 'ex-pushup', name: 'Push-Up', muscleGroup: 'chest', equipment: 'bodyweight' },

  // Back
  { id: 'ex-deadlift', name: 'Deadlift', muscleGroup: 'back', equipment: 'barbell' },
  { id: 'ex-barbell-row', name: 'Barbell Row', muscleGroup: 'back', equipment: 'barbell' },
  { id: 'ex-db-row', name: 'Dumbbell Row', muscleGroup: 'back', equipment: 'dumbbell' },
  { id: 'ex-pullup', name: 'Pull-Up', muscleGroup: 'back', equipment: 'bodyweight' },
  { id: 'ex-lat-pulldown', name: 'Lat Pulldown', muscleGroup: 'back', equipment: 'cable' },
  { id: 'ex-seated-row', name: 'Seated Cable Row', muscleGroup: 'back', equipment: 'cable' },
  { id: 'ex-tbar-row', name: 'T-Bar Row', muscleGroup: 'back', equipment: 'machine' },

  // Shoulders
  { id: 'ex-ohp', name: 'Overhead Press', muscleGroup: 'shoulders', equipment: 'barbell' },
  { id: 'ex-db-shoulder-press', name: 'Dumbbell Shoulder Press', muscleGroup: 'shoulders', equipment: 'dumbbell' },
  { id: 'ex-lateral-raise', name: 'Lateral Raise', muscleGroup: 'shoulders', equipment: 'dumbbell' },
  { id: 'ex-front-raise', name: 'Front Raise', muscleGroup: 'shoulders', equipment: 'dumbbell' },
  { id: 'ex-face-pull', name: 'Face Pull', muscleGroup: 'shoulders', equipment: 'cable' },
  { id: 'ex-reverse-fly', name: 'Reverse Fly', muscleGroup: 'shoulders', equipment: 'dumbbell' },

  // Biceps
  { id: 'ex-barbell-curl', name: 'Barbell Curl', muscleGroup: 'biceps', equipment: 'barbell' },
  { id: 'ex-db-curl', name: 'Dumbbell Curl', muscleGroup: 'biceps', equipment: 'dumbbell' },
  { id: 'ex-hammer-curl', name: 'Hammer Curl', muscleGroup: 'biceps', equipment: 'dumbbell' },
  { id: 'ex-cable-curl', name: 'Cable Curl', muscleGroup: 'biceps', equipment: 'cable' },
  { id: 'ex-preacher-curl', name: 'Preacher Curl', muscleGroup: 'biceps', equipment: 'machine' },

  // Triceps
  { id: 'ex-tricep-pushdown', name: 'Tricep Pushdown', muscleGroup: 'triceps', equipment: 'cable' },
  { id: 'ex-overhead-ext', name: 'Overhead Tricep Extension', muscleGroup: 'triceps', equipment: 'dumbbell' },
  { id: 'ex-skull-crusher', name: 'Skull Crusher', muscleGroup: 'triceps', equipment: 'barbell' },
  { id: 'ex-dips', name: 'Dips', muscleGroup: 'triceps', equipment: 'bodyweight' },
  { id: 'ex-close-grip-bench', name: 'Close-Grip Bench Press', muscleGroup: 'triceps', equipment: 'barbell' },

  // Legs
  { id: 'ex-squat', name: 'Barbell Squat', muscleGroup: 'legs', equipment: 'barbell' },
  { id: 'ex-front-squat', name: 'Front Squat', muscleGroup: 'legs', equipment: 'barbell' },
  { id: 'ex-leg-press', name: 'Leg Press', muscleGroup: 'legs', equipment: 'machine' },
  { id: 'ex-romanian-dl', name: 'Romanian Deadlift', muscleGroup: 'legs', equipment: 'barbell' },
  { id: 'ex-leg-curl', name: 'Leg Curl', muscleGroup: 'legs', equipment: 'machine' },
  { id: 'ex-leg-ext', name: 'Leg Extension', muscleGroup: 'legs', equipment: 'machine' },
  { id: 'ex-calf-raise', name: 'Calf Raise', muscleGroup: 'legs', equipment: 'machine' },
  { id: 'ex-lunges', name: 'Lunges', muscleGroup: 'legs', equipment: 'dumbbell' },
  { id: 'ex-hip-thrust', name: 'Hip Thrust', muscleGroup: 'legs', equipment: 'barbell' },
  { id: 'ex-goblet-squat', name: 'Goblet Squat', muscleGroup: 'legs', equipment: 'dumbbell' },

  // Core
  { id: 'ex-plank', name: 'Plank', muscleGroup: 'core', equipment: 'bodyweight' },
  { id: 'ex-crunch', name: 'Crunch', muscleGroup: 'core', equipment: 'bodyweight' },
  { id: 'ex-leg-raise', name: 'Hanging Leg Raise', muscleGroup: 'core', equipment: 'bodyweight' },
  { id: 'ex-cable-crunch', name: 'Cable Crunch', muscleGroup: 'core', equipment: 'cable' },
  { id: 'ex-ab-wheel', name: 'Ab Wheel Rollout', muscleGroup: 'core', equipment: 'other' },
]

export const DEFAULT_TEMPLATES: WorkoutTemplate[] = [
  {
    id: 'tpl-push',
    name: 'Push Day',
    isPreset: true,
    warmUp: [
      { id: 'wu-push-1', type: 'stretching', label: 'Upper Body Stretching', durationMinutes: 5 },
    ],
    exercises: [
      DEFAULT_EXERCISES.find((e) => e.id === 'ex-bench-press')!,
      DEFAULT_EXERCISES.find((e) => e.id === 'ex-incline-bench')!,
      DEFAULT_EXERCISES.find((e) => e.id === 'ex-db-fly')!,
      DEFAULT_EXERCISES.find((e) => e.id === 'ex-ohp')!,
      DEFAULT_EXERCISES.find((e) => e.id === 'ex-lateral-raise')!,
      DEFAULT_EXERCISES.find((e) => e.id === 'ex-tricep-pushdown')!,
      DEFAULT_EXERCISES.find((e) => e.id === 'ex-overhead-ext')!,
    ],
    coolDown: [],
  },
  {
    id: 'tpl-pull',
    name: 'Pull Day',
    isPreset: true,
    warmUp: [
      { id: 'wu-pull-1', type: 'stretching', label: 'Upper Body Stretching', durationMinutes: 5 },
    ],
    exercises: [
      DEFAULT_EXERCISES.find((e) => e.id === 'ex-deadlift')!,
      DEFAULT_EXERCISES.find((e) => e.id === 'ex-barbell-row')!,
      DEFAULT_EXERCISES.find((e) => e.id === 'ex-lat-pulldown')!,
      DEFAULT_EXERCISES.find((e) => e.id === 'ex-seated-row')!,
      DEFAULT_EXERCISES.find((e) => e.id === 'ex-face-pull')!,
      DEFAULT_EXERCISES.find((e) => e.id === 'ex-barbell-curl')!,
      DEFAULT_EXERCISES.find((e) => e.id === 'ex-hammer-curl')!,
    ],
    coolDown: [],
  },
  {
    id: 'tpl-legs',
    name: 'Leg Day',
    isPreset: true,
    warmUp: [
      { id: 'wu-legs-1', type: 'treadmill', label: 'Treadmill Walk', durationMinutes: 5 },
      { id: 'wu-legs-2', type: 'stretching', label: 'Lower Body Stretching', durationMinutes: 5 },
    ],
    exercises: [
      DEFAULT_EXERCISES.find((e) => e.id === 'ex-squat')!,
      DEFAULT_EXERCISES.find((e) => e.id === 'ex-leg-press')!,
      DEFAULT_EXERCISES.find((e) => e.id === 'ex-romanian-dl')!,
      DEFAULT_EXERCISES.find((e) => e.id === 'ex-leg-curl')!,
      DEFAULT_EXERCISES.find((e) => e.id === 'ex-leg-ext')!,
      DEFAULT_EXERCISES.find((e) => e.id === 'ex-calf-raise')!,
    ],
    coolDown: [
      { id: 'cd-legs-1', type: 'stretching', label: 'Leg Stretching', durationMinutes: 5 },
    ],
  },
  {
    id: 'tpl-upper',
    name: 'Upper Body',
    isPreset: true,
    warmUp: [
      { id: 'wu-upper-1', type: 'spin-bike', label: 'Spin Bike Warm-Up', durationMinutes: 5 },
    ],
    exercises: [
      DEFAULT_EXERCISES.find((e) => e.id === 'ex-bench-press')!,
      DEFAULT_EXERCISES.find((e) => e.id === 'ex-barbell-row')!,
      DEFAULT_EXERCISES.find((e) => e.id === 'ex-ohp')!,
      DEFAULT_EXERCISES.find((e) => e.id === 'ex-lat-pulldown')!,
      DEFAULT_EXERCISES.find((e) => e.id === 'ex-db-curl')!,
      DEFAULT_EXERCISES.find((e) => e.id === 'ex-tricep-pushdown')!,
    ],
    coolDown: [],
  },
]
