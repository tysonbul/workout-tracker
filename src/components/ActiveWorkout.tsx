import { useState, useEffect, useRef, useCallback } from 'react'
import {
  Timer,
  ChevronRight,
  Check,
  SkipForward,
  Plus,
  Trash2,
  ArrowLeftRight,
  X,
  Search,
  Flag,
  Play,
} from 'lucide-react'
import { useWorkout } from '../context/WorkoutContext'
import type {
  WorkoutTemplate,
  Exercise,
  ExerciseLog,
  WorkoutSet,
  WarmUpLog,
  CoolDownLog,
  CompletedWorkout,
} from '../types'

function localDateString(d: Date): string {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

type Phase = 'warm-up' | 'exercises' | 'cool-down'

interface ActiveWorkoutProps {
  template: WorkoutTemplate
  onFinish: () => void
}

export default function ActiveWorkout({ template, onFinish }: ActiveWorkoutProps) {
  const { data, addCompletedWorkout } = useWorkout()
  const startTimeRef = useRef(new Date().toISOString())
  const [elapsed, setElapsed] = useState(0)

  // Phase management
  const hasWarmUp = template.warmUp.length > 0
  const hasCoolDown = template.coolDown.length > 0
  const [phase, setPhase] = useState<Phase>(hasWarmUp ? 'warm-up' : 'exercises')

  // Warm-up / cool-down logs
  const [warmUpLog, setWarmUpLog] = useState<WarmUpLog[]>(
    template.warmUp.map((w) => ({ activityId: w.id, label: w.label, completed: false }))
  )
  const [coolDownLog, setCoolDownLog] = useState<CoolDownLog[]>(
    template.coolDown.map((c) => ({ activityId: c.id, label: c.label, completed: false }))
  )

  // Exercise state
  const [exercises, setExercises] = useState<Exercise[]>([...template.exercises])
  const [exerciseLogs, setExerciseLogs] = useState<ExerciseLog[]>(
    template.exercises.map((e) => ({
      exerciseId: e.id,
      exerciseName: e.name,
      sets: [],
    }))
  )
  // Swap modal
  const [showSwapModal, setShowSwapModal] = useState(false)
  const [swapIndex, setSwapIndex] = useState<number | null>(null)

  // Confirm finish modal
  const [showFinishConfirm, setShowFinishConfirm] = useState(false)

  // Timer
  useEffect(() => {
    const interval = setInterval(() => setElapsed((e) => e + 1), 1000)
    return () => clearInterval(interval)
  }, [])

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600)
    const m = Math.floor((seconds % 3600) / 60)
    const s = seconds % 60
    if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
    return `${m}:${String(s).padStart(2, '0')}`
  }

  // Set management
  const addSet = useCallback((exIndex: number) => {
    setExerciseLogs((prev) =>
      prev.map((log, i) =>
        i === exIndex
          ? { ...log, sets: [...log.sets, { weight: 0, reps: 0 }] }
          : log
      )
    )
  }, [])

  const updateSet = useCallback(
    (exIndex: number, setIndex: number, field: keyof WorkoutSet, value: number) => {
      setExerciseLogs((prev) =>
        prev.map((log, i) =>
          i === exIndex
            ? {
                ...log,
                sets: log.sets.map((s, si) =>
                  si === setIndex ? { ...s, [field]: value } : s
                ),
              }
            : log
        )
      )
    },
    []
  )

  const removeSet = useCallback(
    (exIndex: number, setIndex: number) => {
      setExerciseLogs((prev) =>
        prev.map((log, i) =>
          i === exIndex
            ? { ...log, sets: log.sets.filter((_, si) => si !== setIndex) }
            : log
        )
      )
    },
    []
  )

  // Swap exercise
  const handleSwap = (newExercise: Exercise) => {
    if (swapIndex === null) return
    setExercises((prev) => prev.map((e, i) => (i === swapIndex ? newExercise : e)))
    setExerciseLogs((prev) =>
      prev.map((log, i) =>
        i === swapIndex
          ? { exerciseId: newExercise.id, exerciseName: newExercise.name, sets: [] }
          : log
      )
    )
    setShowSwapModal(false)
    setSwapIndex(null)
  }

  // Finish workout
  const handleFinish = () => {
    const endTime = new Date().toISOString()
    const completed: CompletedWorkout = {
      id: crypto.randomUUID(),
      templateId: template.id,
      templateName: template.name,
      date: localDateString(new Date()),
      startTime: startTimeRef.current,
      endTime,
      durationSeconds: elapsed,
      warmUpLog,
      exerciseLogs,
      coolDownLog,
    }
    addCompletedWorkout(completed)
    onFinish()
  }

  return (
    <div className="min-h-screen bg-app-bg flex flex-col">
      {/* Top bar with timer */}
      <div className="sticky top-0 z-30 bg-[#0d1018] border-b border-app-border px-4 py-3">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowFinishConfirm(true)}
              className="p-1.5 rounded-lg hover:bg-app-hover transition-colors"
            >
              <X size={18} className="text-gray-400" />
            </button>
            <span className="text-sm font-semibold text-white truncate">{template.name}</span>
          </div>
          <div className="flex items-center gap-2 bg-app-surface border border-app-border rounded-xl px-3 py-1.5">
            <Timer size={14} className="text-app-accent" />
            <span className="text-sm font-mono font-bold text-white">{formatTime(elapsed)}</span>
          </div>
        </div>
      </div>

      {/* Phase tabs */}
      <div className="bg-[#0d1018] border-b border-app-border">
        <div className="flex max-w-2xl mx-auto">
          {hasWarmUp && (
            <button
              onClick={() => setPhase('warm-up')}
              className={`flex-1 py-2.5 text-xs font-semibold text-center transition-colors ${
                phase === 'warm-up'
                  ? 'text-app-accent border-b-2 border-app-accent'
                  : 'text-gray-500'
              }`}
            >
              Warm-up
            </button>
          )}
          <button
            onClick={() => setPhase('exercises')}
            className={`flex-1 py-2.5 text-xs font-semibold text-center transition-colors ${
              phase === 'exercises'
                ? 'text-app-accent border-b-2 border-app-accent'
                : 'text-gray-500'
            }`}
          >
            Exercises
          </button>
          {hasCoolDown && (
            <button
              onClick={() => setPhase('cool-down')}
              className={`flex-1 py-2.5 text-xs font-semibold text-center transition-colors ${
                phase === 'cool-down'
                  ? 'text-app-accent border-b-2 border-app-accent'
                  : 'text-gray-500'
              }`}
            >
              Cool-down
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 md:p-8 max-w-2xl mx-auto w-full">
        {/* Warm-up phase */}
        {phase === 'warm-up' && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white">Warm-up</h2>
            <div className="space-y-3">
              {template.warmUp.map((w, i) => (
                <ActivityTimer
                  key={w.id}
                  label={w.label}
                  durationMinutes={w.durationMinutes}
                  isCompleted={warmUpLog[i].completed}
                  onComplete={() =>
                    setWarmUpLog((prev) =>
                      prev.map((l, li) => (li === i ? { ...l, completed: true } : l))
                    )
                  }
                />
              ))}
            </div>
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setPhase('exercises')}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-app-accent text-[#0a0d14] text-sm font-semibold hover:bg-app-accent-hover transition-all"
              >
                Continue
                <ChevronRight size={14} />
              </button>
              <button
                onClick={() => setPhase('exercises')}
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-app-border text-gray-400 text-sm font-medium hover:bg-app-hover transition-all"
              >
                <SkipForward size={14} />
                Skip
              </button>
            </div>
          </div>
        )}

        {/* Exercises phase — scrollable list */}
        {phase === 'exercises' && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white">Exercises</h2>

            <div className="space-y-4">
              {exercises.map((exercise, exIdx) => {
                const log = exerciseLogs[exIdx]
                return (
                  <div
                    key={`${exercise.id}-${exIdx}`}
                    className="bg-app-surface border border-app-border rounded-2xl overflow-hidden"
                  >
                    {/* Exercise header */}
                    <div className="flex items-center gap-3 px-4 py-3 border-b border-app-border">
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-white">{exercise.name}</div>
                        <div className="text-[10px] text-gray-500 capitalize">
                          {exercise.muscleGroup} · {exercise.equipment}
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setSwapIndex(exIdx)
                          setShowSwapModal(true)
                        }}
                        className="p-1.5 rounded-lg text-gray-600 hover:text-app-accent hover:bg-app-hover transition-all"
                        title="Swap exercise"
                      >
                        <ArrowLeftRight size={14} />
                      </button>
                    </div>

                    {/* Sets */}
                    {log.sets.length > 0 && (
                      <div className="grid grid-cols-[2rem_1fr_1fr_2rem] gap-2 px-4 py-2 border-b border-app-border">
                        <div className="text-[10px] font-semibold text-gray-500 uppercase">Set</div>
                        <div className="text-[10px] font-semibold text-gray-500 uppercase">Weight</div>
                        <div className="text-[10px] font-semibold text-gray-500 uppercase">Reps</div>
                        <div />
                      </div>
                    )}
                    {log.sets.map((set, si) => (
                      <div
                        key={si}
                        className="grid grid-cols-[2rem_1fr_1fr_2rem] gap-2 px-4 py-1.5 items-center"
                      >
                        <div className="text-xs font-bold text-gray-500">{si + 1}</div>
                        <input
                          type="number"
                          value={set.weight || ''}
                          onChange={(e) => updateSet(exIdx, si, 'weight', Number(e.target.value))}
                          placeholder="0"
                          min={0}
                          step={2.5}
                          className="w-full min-w-0 bg-app-bg border border-app-border rounded-lg px-2 py-1.5 text-sm text-white text-center focus:outline-none focus:border-app-accent transition-colors"
                        />
                        <input
                          type="number"
                          value={set.reps || ''}
                          onChange={(e) => updateSet(exIdx, si, 'reps', Number(e.target.value))}
                          placeholder="0"
                          min={0}
                          className="w-full min-w-0 bg-app-bg border border-app-border rounded-lg px-2 py-1.5 text-sm text-white text-center focus:outline-none focus:border-app-accent transition-colors"
                        />
                        <button
                          onClick={() => removeSet(exIdx, si)}
                          className="p-1 text-gray-600 hover:text-red-400 transition-colors flex justify-center"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    ))}

                    {/* Add set */}
                    <button
                      onClick={() => addSet(exIdx)}
                      className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs text-app-accent font-medium hover:bg-app-hover transition-colors"
                    >
                      <Plus size={12} />
                      Add Set
                    </button>
                  </div>
                )
              })}
            </div>

            {/* Finish / Cool-down button */}
            <div className="pt-2">
              {hasCoolDown ? (
                <button
                  onClick={() => setPhase('cool-down')}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-app-accent text-[#0a0d14] text-sm font-semibold hover:bg-app-accent-hover transition-all"
                >
                  Cool-down
                  <ChevronRight size={14} />
                </button>
              ) : (
                <button
                  onClick={() => setShowFinishConfirm(true)}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-app-accent text-[#0a0d14] text-sm font-semibold hover:bg-app-accent-hover transition-all"
                >
                  <Flag size={14} />
                  Finish Workout
                </button>
              )}
            </div>
          </div>
        )}

        {/* Cool-down phase */}
        {phase === 'cool-down' && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white">Cool-down</h2>
            <div className="space-y-3">
              {template.coolDown.map((c, i) => (
                <ActivityTimer
                  key={c.id}
                  label={c.label}
                  durationMinutes={c.durationMinutes}
                  isCompleted={coolDownLog[i].completed}
                  onComplete={() =>
                    setCoolDownLog((prev) =>
                      prev.map((l, li) => (li === i ? { ...l, completed: true } : l))
                    )
                  }
                />
              ))}
            </div>
            <button
              onClick={() => setShowFinishConfirm(true)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-app-accent text-[#0a0d14] text-sm font-semibold hover:bg-app-accent-hover transition-all"
            >
              <Flag size={14} />
              Finish Workout
            </button>
          </div>
        )}
      </div>

      {/* Swap exercise modal */}
      {showSwapModal && (
        <SwapExerciseModal
          exercises={data.exerciseLibrary}
          currentExercises={exercises}
          onSwap={handleSwap}
          onClose={() => {
            setShowSwapModal(false)
            setSwapIndex(null)
          }}
        />
      )}

      {/* Finish confirmation modal */}
      {showFinishConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowFinishConfirm(false)} />
          <div className="relative bg-app-surface border border-app-border rounded-2xl p-6 w-full max-w-sm space-y-4">
            <h3 className="text-base font-bold text-white">Finish workout?</h3>
            <p className="text-sm text-gray-400">
              You've been going for <span className="text-white font-semibold">{formatTime(elapsed)}</span>.
              Your progress will be saved.
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setShowFinishConfirm(false)}
                className="flex-1 py-2.5 rounded-xl border border-app-border text-sm font-medium text-gray-400 hover:bg-app-hover transition-all"
              >
                Keep going
              </button>
              <button
                onClick={handleFinish}
                className="flex-1 py-2.5 rounded-xl bg-app-accent text-[#0a0d14] text-sm font-semibold hover:bg-app-accent-hover transition-all"
              >
                Finish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function ActivityTimer({
  label,
  durationMinutes,
  isCompleted,
  onComplete,
}: {
  label: string
  durationMinutes: number
  isCompleted: boolean
  onComplete: () => void
}) {
  const totalSeconds = durationMinutes * 60
  const [running, setRunning] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [justFinished, setJustFinished] = useState(false)
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  // Timer tick
  useEffect(() => {
    if (!running) return
    const interval = setInterval(() => setElapsed((e) => e + 1), 1000)
    return () => clearInterval(interval)
  }, [running])

  // Auto-complete when time is up
  useEffect(() => {
    if (running && elapsed >= totalSeconds) {
      setRunning(false)
      setJustFinished(true)
      onCompleteRef.current()
      const t = setTimeout(() => setJustFinished(false), 2500)
      return () => clearTimeout(t)
    }
  }, [elapsed, running, totalSeconds])

  const progress = isCompleted ? 1 : elapsed / totalSeconds
  const secondsLeft = totalSeconds - elapsed

  const formatCountdown = (s: number) => {
    const m = Math.floor(Math.max(0, s) / 60)
    const sec = Math.max(0, s) % 60
    return `${m}:${String(sec).padStart(2, '0')}`
  }

  const handleDoneEarly = () => {
    setRunning(false)
    setElapsed(totalSeconds)
    setJustFinished(true)
    onComplete()
    setTimeout(() => setJustFinished(false), 2500)
  }

  // Completed state
  if (isCompleted) {
    return (
      <div className="bg-app-accent-dim border border-app-accent/30 rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Check size={16} className="text-app-accent" />
            <span className="text-sm font-semibold text-app-accent">{label}</span>
          </div>
          <span className="text-xs font-medium text-app-accent">Complete!</span>
        </div>
        <div className="relative h-10 bg-app-bg/50 rounded-full overflow-hidden">
          <div className="absolute inset-0 bg-app-accent/20 rounded-full" />
          <div className={`absolute right-3 top-1/2 -translate-y-1/2 text-xl ${justFinished ? 'cat-celebrate' : ''}`}>
            🐯🏁
          </div>
        </div>
      </div>
    )
  }

  // Running state
  if (running) {
    return (
      <div className="bg-app-surface border border-app-accent/30 rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-white">{label}</span>
          <div className="flex items-center gap-1.5 bg-app-accent/10 px-3 py-1 rounded-lg">
            <Timer size={12} className="text-app-accent" />
            <span className="text-sm font-mono font-bold text-app-accent">
              {formatCountdown(secondsLeft)}
            </span>
          </div>
        </div>
        <div className="relative h-10 bg-app-bg rounded-full overflow-hidden">
          {/* Filled progress */}
          <div
            className="absolute inset-y-0 left-0 bg-gradient-to-r from-app-accent/5 to-app-accent/20 rounded-full transition-all duration-1000 ease-linear"
            style={{ width: `${Math.min(progress * 100, 100)}%` }}
          />
          {/* Dashed path */}
          <div className="absolute inset-y-0 left-8 right-8 flex items-center pointer-events-none">
            <div className="w-full border-t border-dashed border-gray-700/50" />
          </div>
          {/* Cat running */}
          <div
            className="absolute top-1/2 -translate-y-1/2 transition-all duration-1000 ease-linear z-10"
            style={{ left: `clamp(0.75rem, calc(${progress * 100}% - 0.5rem), calc(100% - 3rem))` }}
          >
            <span className="inline-block text-xl">🐯</span>
          </div>
          {/* Flag */}
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-sm z-10">🏁</div>
        </div>
        <button
          onClick={handleDoneEarly}
          className="w-full py-2 rounded-xl border border-app-border text-xs font-medium text-gray-400 hover:bg-app-hover transition-all"
        >
          Done Early
        </button>
      </div>
    )
  }

  // Idle state
  return (
    <div className="bg-app-surface border border-app-border rounded-2xl p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-semibold text-white">{label}</div>
          <div className="text-[11px] text-gray-500">{durationMinutes} min</div>
        </div>
        <button
          onClick={() => setRunning(true)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-app-accent text-[#0a0d14] text-xs font-semibold hover:bg-app-accent-hover transition-all"
        >
          <Play size={12} />
          Start
        </button>
      </div>
      <div className="relative h-10 bg-app-bg rounded-full overflow-hidden">
        {/* Dashed path */}
        <div className="absolute inset-y-0 left-8 right-8 flex items-center pointer-events-none">
          <div className="w-full border-t border-dashed border-gray-700/50" />
        </div>
        {/* Cat idle */}
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-xl">🐯</div>
        {/* Flag */}
        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-sm">🏁</div>
      </div>
    </div>
  )
}

function SwapExerciseModal({
  exercises,
  currentExercises,
  onSwap,
  onClose,
}: {
  exercises: Exercise[]
  currentExercises: Exercise[]
  onSwap: (exercise: Exercise) => void
  onClose: () => void
}) {
  const [search, setSearch] = useState('')
  const currentIds = new Set(currentExercises.map((e) => e.id))

  const filtered = exercises.filter(
    (e) => !currentIds.has(e.id) && e.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-app-surface border border-app-border rounded-t-2xl md:rounded-2xl w-full md:max-w-lg max-h-[70vh] flex flex-col">
        <div className="px-4 pt-4 pb-3 border-b border-app-border">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-white">Swap Exercise</h3>
            <button onClick={onClose} className="p-1 text-gray-500 hover:text-white transition-colors">
              <X size={16} />
            </button>
          </div>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search exercises..."
              className="w-full bg-app-bg border border-app-border rounded-xl pl-8 pr-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-app-accent transition-colors"
              autoFocus
            />
          </div>
        </div>
        <div className="overflow-y-auto flex-1 p-2">
          {filtered.map((e) => (
            <button
              key={e.id}
              onClick={() => onSwap(e)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-app-hover transition-colors"
            >
              <div className="flex-1 min-w-0">
                <div className="text-sm text-white">{e.name}</div>
                <div className="text-[10px] text-gray-500 capitalize">
                  {e.muscleGroup} · {e.equipment}
                </div>
              </div>
              <ArrowLeftRight size={14} className="text-gray-500 shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
