// ── Exercise Library ──

export type MuscleGroup =
  | 'chest'
  | 'back'
  | 'shoulders'
  | 'biceps'
  | 'triceps'
  | 'legs'
  | 'core'
  | 'full-body'

export type Equipment =
  | 'barbell'
  | 'dumbbell'
  | 'cable'
  | 'machine'
  | 'bodyweight'
  | 'kettlebell'
  | 'band'
  | 'other'

export interface Exercise {
  id: string
  name: string
  muscleGroup: MuscleGroup
  equipment: Equipment
}

// ── Warm-up / Cool-down ──

export type WarmUpType = 'stretching' | 'spin-bike' | 'treadmill' | 'custom'

export interface WarmUpActivity {
  id: string
  type: WarmUpType
  label: string
  durationMinutes: number
}

export interface CoolDownActivity {
  id: string
  type: WarmUpType // same options
  label: string
  durationMinutes: number
}

// ── Workout Templates ──

export interface WorkoutTemplate {
  id: string
  name: string
  warmUp: WarmUpActivity[]
  exercises: Exercise[]
  coolDown: CoolDownActivity[]
  isPreset: boolean
}

// ── Logging (active / completed workouts) ──

export interface WorkoutSet {
  weight: number
  reps: number
}

export interface ExerciseLog {
  exerciseId: string
  exerciseName: string
  sets: WorkoutSet[]
}

export interface WarmUpLog {
  activityId: string
  label: string
  completed: boolean
}

export interface CoolDownLog {
  activityId: string
  label: string
  completed: boolean
}

export interface CompletedWorkout {
  id: string
  templateId: string
  templateName: string
  date: string // ISO date string YYYY-MM-DD
  startTime: string // ISO timestamp
  endTime: string // ISO timestamp
  durationSeconds: number
  warmUpLog: WarmUpLog[]
  exerciseLogs: ExerciseLog[]
  coolDownLog: CoolDownLog[]
}

// ── App Data (persisted) ──

export interface AppData {
  exerciseLibrary: Exercise[]
  workoutTemplates: WorkoutTemplate[]
  completedWorkouts: CompletedWorkout[]
  version: number
}
