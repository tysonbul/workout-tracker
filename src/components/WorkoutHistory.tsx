import { useState, useMemo } from 'react'
import { ChevronRight, Clock, Dumbbell, Trash2, ArrowLeft } from 'lucide-react'
import { useWorkout } from '../context/WorkoutContext'
import type { CompletedWorkout } from '../types'

export default function WorkoutHistory() {
  const { data, deleteCompletedWorkout } = useWorkout()
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const sorted = useMemo(
    () =>
      [...data.completedWorkouts].sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      ),
    [data.completedWorkouts]
  )

  const selected = selectedId ? sorted.find((w) => w.id === selectedId) : null

  if (selected) {
    return <WorkoutDetail workout={selected} onBack={() => setSelectedId(null)} onDelete={() => {
      deleteCompletedWorkout(selected.id)
      setSelectedId(null)
    }} />
  }

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-bold text-white">History</h1>
        <p className="text-sm text-gray-400 mt-1">
          {sorted.length} workout{sorted.length !== 1 ? 's' : ''} logged
        </p>
      </div>

      {sorted.length === 0 && (
        <div className="text-center py-16">
          <Dumbbell size={32} className="mx-auto text-gray-700 mb-3" />
          <p className="text-sm text-gray-500">No workouts yet</p>
          <p className="text-xs text-gray-600 mt-1">Start a workout to see it here</p>
        </div>
      )}

      <div className="space-y-2">
        {sorted.map((w) => (
          <button
            key={w.id}
            onClick={() => setSelectedId(w.id)}
            className="w-full flex items-center gap-3 bg-app-surface border border-app-border rounded-2xl px-4 py-3.5 text-left hover:bg-app-hover transition-colors"
          >
            <div className="w-9 h-9 rounded-xl bg-app-accent-dim flex items-center justify-center shrink-0">
              <Dumbbell size={16} className="text-app-accent" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-white">{w.templateName}</div>
              <div className="text-[11px] text-gray-500 flex items-center gap-2">
                <span>{formatDate(w.date)}</span>
                <span>·</span>
                <span className="flex items-center gap-1">
                  <Clock size={10} />
                  {formatDuration(w.durationSeconds)}
                </span>
              </div>
            </div>
            <ChevronRight size={16} className="text-gray-600 shrink-0" />
          </button>
        ))}
      </div>
    </div>
  )
}

function WorkoutDetail({
  workout,
  onBack,
  onDelete,
}: {
  workout: CompletedWorkout
  onBack: () => void
  onDelete: () => void
}) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={onBack} className="p-2 rounded-lg hover:bg-app-hover transition-colors">
          <ArrowLeft size={18} className="text-gray-400" />
        </button>
        <div className="flex-1">
          <h1 className="text-xl font-bold text-white">{workout.templateName}</h1>
          <p className="text-sm text-gray-400 mt-0.5">
            {formatDate(workout.date)} · {formatDuration(workout.durationSeconds)}
          </p>
        </div>
        <button
          onClick={() => setShowDeleteConfirm(true)}
          className="p-2 rounded-lg text-gray-600 hover:text-red-400 hover:bg-app-hover transition-all"
        >
          <Trash2 size={16} />
        </button>
      </div>

      {/* Warm-up */}
      {workout.warmUpLog.length > 0 && (
        <div>
          <h3 className="text-xs font-semibold text-gray-500 uppercase mb-2">Warm-up</h3>
          <div className="space-y-1.5">
            {workout.warmUpLog.map((w) => (
              <div
                key={w.activityId}
                className="flex items-center gap-2 text-sm text-gray-400"
              >
                <div
                  className={`w-4 h-4 rounded border flex items-center justify-center text-[8px] ${
                    w.completed ? 'bg-app-accent border-app-accent text-[#0a0d14]' : 'border-gray-600'
                  }`}
                >
                  {w.completed && '✓'}
                </div>
                {w.label}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Exercises */}
      <div className="space-y-3">
        {workout.exerciseLogs.map((log) => (
          <div
            key={log.exerciseId}
            className="bg-app-surface border border-app-border rounded-2xl p-4"
          >
            <div className="text-sm font-semibold text-white mb-2">{log.exerciseName}</div>
            {log.sets.length === 0 ? (
              <div className="text-xs text-gray-600 italic">No sets logged</div>
            ) : (
              <div className="space-y-1">
                {log.sets.map((set, i) => (
                  <div key={i} className="flex items-center gap-4 text-xs">
                    <span className="text-gray-500 w-8">Set {i + 1}</span>
                    <span className="text-white font-medium">{set.weight} lbs</span>
                    <span className="text-gray-400">×</span>
                    <span className="text-white font-medium">{set.reps} reps</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Cool-down */}
      {workout.coolDownLog.length > 0 && (
        <div>
          <h3 className="text-xs font-semibold text-gray-500 uppercase mb-2">Cool-down</h3>
          <div className="space-y-1.5">
            {workout.coolDownLog.map((c) => (
              <div
                key={c.activityId}
                className="flex items-center gap-2 text-sm text-gray-400"
              >
                <div
                  className={`w-4 h-4 rounded border flex items-center justify-center text-[8px] ${
                    c.completed ? 'bg-app-accent border-app-accent text-[#0a0d14]' : 'border-gray-600'
                  }`}
                >
                  {c.completed && '✓'}
                </div>
                {c.label}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowDeleteConfirm(false)} />
          <div className="relative bg-app-surface border border-app-border rounded-2xl p-6 w-full max-w-sm space-y-4">
            <h3 className="text-base font-bold text-white">Delete workout?</h3>
            <p className="text-sm text-gray-400">This action cannot be undone.</p>
            <div className="flex gap-2">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 py-2.5 rounded-xl border border-app-border text-sm font-medium text-gray-400 hover:bg-app-hover transition-all"
              >
                Cancel
              </button>
              <button
                onClick={onDelete}
                className="flex-1 py-2.5 rounded-xl bg-red-500 text-white text-sm font-semibold hover:bg-red-600 transition-all"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}

function formatDuration(seconds: number): string {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  if (h > 0) return `${h}h ${m}m`
  return `${m}m`
}
