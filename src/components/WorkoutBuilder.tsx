import { useState } from 'react'
import { ArrowLeft, Plus, X, GripVertical, Search } from 'lucide-react'
import { useWorkout } from '../context/WorkoutContext'
import type { Exercise, WarmUpActivity, CoolDownActivity, WorkoutTemplate, WarmUpType } from '../types'

interface WorkoutBuilderProps {
  onClose: () => void
}

const WARMUP_TYPES: { value: WarmUpType; label: string }[] = [
  { value: 'stretching', label: 'Stretching' },
  { value: 'spin-bike', label: 'Spin Bike' },
  { value: 'treadmill', label: 'Treadmill' },
  { value: 'custom', label: 'Custom' },
]

export default function WorkoutBuilder({ onClose }: WorkoutBuilderProps) {
  const { data, addTemplate } = useWorkout()

  const [name, setName] = useState('')
  const [warmUp, setWarmUp] = useState<WarmUpActivity[]>([])
  const [exercises, setExercises] = useState<Exercise[]>([])
  const [coolDown, setCoolDown] = useState<CoolDownActivity[]>([])
  const [showExercisePicker, setShowExercisePicker] = useState(false)

  const handleSave = () => {
    if (!name.trim() || exercises.length === 0) return
    const template: WorkoutTemplate = {
      id: crypto.randomUUID(),
      name: name.trim(),
      warmUp,
      exercises,
      coolDown,
      isPreset: false,
    }
    addTemplate(template)
    onClose()
  }

  const addWarmUp = () => {
    setWarmUp([
      ...warmUp,
      { id: crypto.randomUUID(), type: 'stretching', label: 'Stretching', durationMinutes: 5 },
    ])
  }

  const updateWarmUp = (index: number, updates: Partial<WarmUpActivity>) => {
    setWarmUp(warmUp.map((w, i) => (i === index ? { ...w, ...updates } : w)))
  }

  const removeWarmUp = (index: number) => {
    setWarmUp(warmUp.filter((_, i) => i !== index))
  }

  const addCoolDown = () => {
    setCoolDown([
      ...coolDown,
      { id: crypto.randomUUID(), type: 'stretching', label: 'Stretching', durationMinutes: 5 },
    ])
  }

  const updateCoolDown = (index: number, updates: Partial<CoolDownActivity>) => {
    setCoolDown(coolDown.map((c, i) => (i === index ? { ...c, ...updates } : c)))
  }

  const removeCoolDown = (index: number) => {
    setCoolDown(coolDown.filter((_, i) => i !== index))
  }

  const addExercise = (exercise: Exercise) => {
    setExercises([...exercises, exercise])
    setShowExercisePicker(false)
  }

  const removeExercise = (index: number) => {
    setExercises(exercises.filter((_, i) => i !== index))
  }

  const moveExercise = (from: number, to: number) => {
    const updated = [...exercises]
    const [item] = updated.splice(from, 1)
    updated.splice(to, 0, item)
    setExercises(updated)
  }

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <button
          onClick={onClose}
          className="p-2 rounded-lg hover:bg-app-hover transition-colors"
        >
          <ArrowLeft size={18} className="text-gray-400" />
        </button>
        <h1 className="text-xl font-bold text-white">Build Workout</h1>
      </div>

      {/* Name */}
      <div>
        <label className="text-xs font-semibold text-gray-500 uppercase mb-1.5 block">
          Workout Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Monday Push"
          className="w-full bg-app-bg border border-app-border rounded-xl px-3 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-app-accent transition-colors"
        />
      </div>

      {/* Warm-up */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-semibold text-gray-500 uppercase">Warm-up</label>
          <button
            onClick={addWarmUp}
            className="text-xs text-app-accent font-medium flex items-center gap-1 hover:text-app-accent-hover transition-colors"
          >
            <Plus size={12} /> Add
          </button>
        </div>
        {warmUp.length === 0 && (
          <p className="text-xs text-gray-600 italic">No warm-up activities added</p>
        )}
        <div className="space-y-2">
          {warmUp.map((w, i) => (
            <ActivityRow
              key={w.id}
              activity={w}
              onUpdate={(updates) => updateWarmUp(i, updates)}
              onRemove={() => removeWarmUp(i)}
            />
          ))}
        </div>
      </div>

      {/* Exercises */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-semibold text-gray-500 uppercase">Exercises</label>
          <button
            onClick={() => setShowExercisePicker(true)}
            className="text-xs text-app-accent font-medium flex items-center gap-1 hover:text-app-accent-hover transition-colors"
          >
            <Plus size={12} /> Add
          </button>
        </div>
        {exercises.length === 0 && (
          <p className="text-xs text-gray-600 italic">No exercises added yet</p>
        )}
        <div className="space-y-2">
          {exercises.map((ex, i) => (
            <div
              key={`${ex.id}-${i}`}
              className="flex items-center gap-2 bg-app-surface border border-app-border rounded-xl px-3 py-2.5"
            >
              <div className="flex flex-col gap-0.5 shrink-0">
                {i > 0 && (
                  <button
                    onClick={() => moveExercise(i, i - 1)}
                    className="text-gray-600 hover:text-gray-300 transition-colors"
                  >
                    <GripVertical size={12} />
                  </button>
                )}
                {i < exercises.length - 1 && (
                  <button
                    onClick={() => moveExercise(i, i + 1)}
                    className="text-gray-600 hover:text-gray-300 transition-colors"
                  >
                    <GripVertical size={12} />
                  </button>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm text-white font-medium">{ex.name}</div>
                <div className="text-[10px] text-gray-500 capitalize">
                  {ex.muscleGroup} · {ex.equipment}
                </div>
              </div>
              <button
                onClick={() => removeExercise(i)}
                className="p-1 text-gray-600 hover:text-red-400 transition-colors"
              >
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Cool-down */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-semibold text-gray-500 uppercase">Cool-down</label>
          <button
            onClick={addCoolDown}
            className="text-xs text-app-accent font-medium flex items-center gap-1 hover:text-app-accent-hover transition-colors"
          >
            <Plus size={12} /> Add
          </button>
        </div>
        {coolDown.length === 0 && (
          <p className="text-xs text-gray-600 italic">No cool-down activities added</p>
        )}
        <div className="space-y-2">
          {coolDown.map((c, i) => (
            <ActivityRow
              key={c.id}
              activity={c}
              onUpdate={(updates) => updateCoolDown(i, updates)}
              onRemove={() => removeCoolDown(i)}
            />
          ))}
        </div>
      </div>

      {/* Save */}
      <button
        onClick={handleSave}
        disabled={!name.trim() || exercises.length === 0}
        className="w-full py-3 rounded-xl bg-app-accent text-[#0a0d14] text-sm font-semibold hover:bg-app-accent-hover disabled:opacity-40 disabled:cursor-not-allowed transition-all"
      >
        Save Workout
      </button>

      {/* Exercise picker modal */}
      {showExercisePicker && (
        <ExercisePickerModal
          exercises={data.exerciseLibrary}
          onPick={addExercise}
          onClose={() => setShowExercisePicker(false)}
        />
      )}
    </div>
  )
}

function ActivityRow({
  activity,
  onUpdate,
  onRemove,
}: {
  activity: WarmUpActivity | CoolDownActivity
  onUpdate: (updates: Partial<WarmUpActivity>) => void
  onRemove: () => void
}) {
  return (
    <div className="flex items-center gap-2 bg-app-surface border border-app-border rounded-xl px-3 py-2.5">
      <select
        value={activity.type}
        onChange={(e) => {
          const type = e.target.value as WarmUpType
          const label = WARMUP_TYPES.find((t) => t.value === type)?.label ?? type
          onUpdate({ type, label })
        }}
        className="bg-app-bg border border-app-border rounded-lg px-2 py-1.5 text-xs text-white appearance-none focus:outline-none focus:border-app-accent"
      >
        {WARMUP_TYPES.map((t) => (
          <option key={t.value} value={t.value}>
            {t.label}
          </option>
        ))}
      </select>
      {activity.type === 'custom' && (
        <input
          type="text"
          value={activity.label}
          onChange={(e) => onUpdate({ label: e.target.value })}
          placeholder="Activity name"
          className="flex-1 bg-app-bg border border-app-border rounded-lg px-2 py-1.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-app-accent"
        />
      )}
      <div className="flex items-center gap-1 shrink-0">
        <input
          type="number"
          value={activity.durationMinutes}
          onChange={(e) => onUpdate({ durationMinutes: Math.max(1, Number(e.target.value)) })}
          min={1}
          className="w-12 bg-app-bg border border-app-border rounded-lg px-2 py-1.5 text-xs text-white text-center focus:outline-none focus:border-app-accent"
        />
        <span className="text-[10px] text-gray-500">min</span>
      </div>
      <button
        onClick={onRemove}
        className="p-1 text-gray-600 hover:text-red-400 transition-colors"
      >
        <X size={14} />
      </button>
    </div>
  )
}

function ExercisePickerModal({
  exercises,
  onPick,
  onClose,
}: {
  exercises: Exercise[]
  onPick: (exercise: Exercise) => void
  onClose: () => void
}) {
  const [search, setSearch] = useState('')
  const [filterGroup, setFilterGroup] = useState<string>('all')

  const filtered = exercises.filter((e) => {
    const matchesSearch = e.name.toLowerCase().includes(search.toLowerCase())
    const matchesGroup = filterGroup === 'all' || e.muscleGroup === filterGroup
    return matchesSearch && matchesGroup
  })

  const groups = ['all', ...Array.from(new Set(exercises.map((e) => e.muscleGroup)))]

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-app-surface border border-app-border rounded-t-2xl md:rounded-2xl w-full md:max-w-lg max-h-[80vh] flex flex-col">
        <div className="px-4 pt-4 pb-3 border-b border-app-border">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-white">Add Exercise</h3>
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
          <div className="flex gap-1.5 mt-3 overflow-x-auto pb-1">
            {groups.map((g) => (
              <button
                key={g}
                onClick={() => setFilterGroup(g)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap transition-all ${
                  filterGroup === g
                    ? 'bg-app-accent text-[#0a0d14]'
                    : 'bg-app-bg text-gray-400 hover:text-white'
                }`}
              >
                {g === 'all' ? 'All' : g.charAt(0).toUpperCase() + g.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-y-auto flex-1 p-2">
          {filtered.length === 0 && (
            <p className="text-center text-xs text-gray-600 py-8">No exercises found</p>
          )}
          {filtered.map((e) => (
            <button
              key={e.id}
              onClick={() => onPick(e)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-app-hover transition-colors"
            >
              <div className="flex-1 min-w-0">
                <div className="text-sm text-white">{e.name}</div>
                <div className="text-[10px] text-gray-500 capitalize">
                  {e.muscleGroup} · {e.equipment}
                </div>
              </div>
              <Plus size={14} className="text-gray-500 shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
