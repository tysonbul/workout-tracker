import { useState } from 'react'
import { WorkoutProvider } from './context/WorkoutContext'
import Layout from './components/Layout'
import Dashboard from './components/Dashboard'
import WorkoutList from './components/WorkoutList'
import ActiveWorkout from './components/ActiveWorkout'
import WorkoutHistory from './components/WorkoutHistory'
import DataManagement from './components/DataManagement'
import type { WorkoutTemplate } from './types'

type View =
  | { type: 'dashboard' }
  | { type: 'workouts' }
  | { type: 'history' }
  | { type: 'data' }

type NavView = 'dashboard' | 'workouts' | 'history' | 'data'

function AppContent() {
  const [view, setView] = useState<View>({ type: 'dashboard' })
  const [activeTemplate, setActiveTemplate] = useState<WorkoutTemplate | null>(null)

  const navView: NavView = view.type as NavView

  const handleStartWorkout = (template: WorkoutTemplate) => {
    setActiveTemplate(template)
  }

  const handleFinishWorkout = () => {
    setActiveTemplate(null)
  }

  // Active workout takes over the entire screen
  if (activeTemplate) {
    return (
      <ActiveWorkout
        template={activeTemplate}
        onFinish={handleFinishWorkout}
      />
    )
  }

  return (
    <Layout view={navView} onNavigate={(v) => setView({ type: v })}>
      {view.type === 'dashboard' && (
        <Dashboard
          onStartWorkout={handleStartWorkout}
          onGoToWorkouts={() => setView({ type: 'workouts' })}
        />
      )}
      {view.type === 'workouts' && (
        <WorkoutList onStartWorkout={handleStartWorkout} />
      )}
      {view.type === 'history' && <WorkoutHistory />}
      {view.type === 'data' && <DataManagement />}
    </Layout>
  )
}

export default function App() {
  return (
    <WorkoutProvider>
      <AppContent />
    </WorkoutProvider>
  )
}
