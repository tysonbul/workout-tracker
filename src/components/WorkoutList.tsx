import { useState } from 'react'
import { Dumbbell, Plus, Trash2, Play, ChevronRight } from 'lucide-react'
import { useWorkout } from '../context/WorkoutContext'
import type { WorkoutTemplate } from '../types'
import WorkoutBuilder from './WorkoutBuilder'

interface WorkoutListProps {
  onStartWorkout: (template: WorkoutTemplate) => void
}

export default function WorkoutList({ onStartWorkout }: WorkoutListProps) {
  const { data, deleteTemplate } = useWorkout()
  const [showBuilder, setShowBuilder] = useState(false)
  const [expandedId, setExpandedId] = useState<string | null>(null)

  if (showBuilder) {
    return <WorkoutBuilder onClose={() => setShowBuilder(false)} />
  }

  const presets = data.workoutTemplates.filter((t) => t.isPreset)
  const custom = data.workoutTemplates.filter((t) => !t.isPreset)

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">Workouts</h1>
          <p className="text-sm text-gray-400 mt-1">Choose or build a workout</p>
        </div>
        <button
          onClick={() => setShowBuilder(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-app-accent text-[#0a0d14] text-sm font-semibold hover:bg-app-accent-hover transition-all"
        >
          <Plus size={16} />
          New
        </button>
      </div>

      {/* Preset workouts */}
      <Section title="Preset Workouts">
        {presets.map((t) => (
          <TemplateCard
            key={t.id}
            template={t}
            expanded={expandedId === t.id}
            onToggle={() => setExpandedId(expandedId === t.id ? null : t.id)}
            onStart={() => onStartWorkout(t)}
          />
        ))}
      </Section>

      {/* Custom workouts */}
      {custom.length > 0 && (
        <Section title="My Workouts">
          {custom.map((t) => (
            <TemplateCard
              key={t.id}
              template={t}
              expanded={expandedId === t.id}
              onToggle={() => setExpandedId(expandedId === t.id ? null : t.id)}
              onStart={() => onStartWorkout(t)}
              onDelete={() => deleteTemplate(t.id)}
            />
          ))}
        </Section>
      )}
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">{title}</h2>
      <div className="space-y-2">{children}</div>
    </div>
  )
}

function TemplateCard({
  template,
  expanded,
  onToggle,
  onStart,
  onDelete,
}: {
  template: WorkoutTemplate
  expanded: boolean
  onToggle: () => void
  onStart: () => void
  onDelete?: () => void
}) {
  return (
    <div className="bg-app-surface border border-app-border rounded-2xl overflow-hidden">
      <div
        className="flex items-center gap-3 px-4 py-3.5 cursor-pointer hover:bg-app-hover transition-colors"
        onClick={onToggle}
      >
        <div className="w-9 h-9 rounded-xl bg-app-accent-dim flex items-center justify-center shrink-0">
          <Dumbbell size={16} className="text-app-accent" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-white">{template.name}</div>
          <div className="text-[11px] text-gray-500">
            {template.exercises.length} exercise{template.exercises.length !== 1 ? 's' : ''}
            {template.warmUp.length > 0 && ' · Warm-up'}
            {template.coolDown.length > 0 && ' · Cool-down'}
          </div>
        </div>
        <ChevronRight
          size={16}
          className={`text-gray-500 transition-transform ${expanded ? 'rotate-90' : ''}`}
        />
      </div>

      {expanded && (
        <div className="px-4 pb-4 border-t border-app-border pt-3 space-y-3">
          {template.warmUp.length > 0 && (
            <div>
              <div className="text-[10px] font-semibold text-gray-500 uppercase mb-1">Warm-up</div>
              {template.warmUp.map((w) => (
                <div key={w.id} className="text-xs text-gray-400">
                  {w.label} — {w.durationMinutes} min
                </div>
              ))}
            </div>
          )}

          <div>
            <div className="text-[10px] font-semibold text-gray-500 uppercase mb-1">Exercises</div>
            {template.exercises.map((e, i) => (
              <div key={e.id} className="text-xs text-gray-400">
                {i + 1}. {e.name}
              </div>
            ))}
          </div>

          {template.coolDown.length > 0 && (
            <div>
              <div className="text-[10px] font-semibold text-gray-500 uppercase mb-1">Cool-down</div>
              {template.coolDown.map((c) => (
                <div key={c.id} className="text-xs text-gray-400">
                  {c.label} — {c.durationMinutes} min
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2 pt-1">
            <button
              onClick={onStart}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-app-accent text-[#0a0d14] text-sm font-semibold hover:bg-app-accent-hover transition-all"
            >
              <Play size={14} />
              Start Workout
            </button>
            {onDelete && (
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onDelete()
                }}
                className="p-2.5 rounded-xl border border-app-border text-gray-500 hover:text-red-400 hover:border-red-400/30 transition-all"
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
