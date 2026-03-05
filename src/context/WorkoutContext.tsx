import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react'
import type { AppData, Exercise, WorkoutTemplate, CompletedWorkout } from '../types'
import { loadData, saveData } from '../utils/storage'
import { DEFAULT_EXERCISES, DEFAULT_TEMPLATES } from '../utils/defaults'

interface WorkoutContextValue {
  data: AppData

  // Templates
  addTemplate: (template: WorkoutTemplate) => void
  updateTemplate: (template: WorkoutTemplate) => void
  deleteTemplate: (id: string) => void

  // Completed workouts
  addCompletedWorkout: (workout: CompletedWorkout) => void
  deleteCompletedWorkout: (id: string) => void

  // Exercise library
  addExercise: (exercise: Exercise) => void

  // Data management
  replaceData: (data: AppData) => void
  clearAllData: () => void
}

const WorkoutContext = createContext<WorkoutContextValue | null>(null)

function buildDefaultData(): AppData {
  return {
    exerciseLibrary: DEFAULT_EXERCISES,
    workoutTemplates: DEFAULT_TEMPLATES,
    completedWorkouts: [],
    version: 1,
  }
}

export function WorkoutProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(() => {
    return loadData() ?? buildDefaultData()
  })

  useEffect(() => {
    saveData(data)
  }, [data])

  const addTemplate = useCallback((template: WorkoutTemplate) => {
    setData((prev) => ({ ...prev, workoutTemplates: [...prev.workoutTemplates, template] }))
  }, [])

  const updateTemplate = useCallback((template: WorkoutTemplate) => {
    setData((prev) => ({
      ...prev,
      workoutTemplates: prev.workoutTemplates.map((t) => (t.id === template.id ? template : t)),
    }))
  }, [])

  const deleteTemplate = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      workoutTemplates: prev.workoutTemplates.filter((t) => t.id !== id),
    }))
  }, [])

  const addCompletedWorkout = useCallback((workout: CompletedWorkout) => {
    setData((prev) => ({
      ...prev,
      completedWorkouts: [...prev.completedWorkouts, workout],
    }))
  }, [])

  const deleteCompletedWorkout = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      completedWorkouts: prev.completedWorkouts.filter((w) => w.id !== id),
    }))
  }, [])

  const addExercise = useCallback((exercise: Exercise) => {
    setData((prev) => ({
      ...prev,
      exerciseLibrary: [...prev.exerciseLibrary, exercise],
    }))
  }, [])

  const replaceData = useCallback((newData: AppData) => {
    setData(newData)
  }, [])

  const clearAllData = useCallback(() => {
    setData(buildDefaultData())
  }, [])

  return (
    <WorkoutContext.Provider
      value={{
        data,
        addTemplate,
        updateTemplate,
        deleteTemplate,
        addCompletedWorkout,
        deleteCompletedWorkout,
        addExercise,
        replaceData,
        clearAllData,
      }}
    >
      {children}
    </WorkoutContext.Provider>
  )
}

export function useWorkout() {
  const ctx = useContext(WorkoutContext)
  if (!ctx) throw new Error('useWorkout must be used within WorkoutProvider')
  return ctx
}
