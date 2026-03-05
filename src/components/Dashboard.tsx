import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, Dumbbell, Flame, Calendar as CalendarIcon, Play } from 'lucide-react'
import { useWorkout } from '../context/WorkoutContext'
import type { WorkoutTemplate } from '../types'

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

interface DashboardProps {
  onStartWorkout: (template: WorkoutTemplate) => void
  onGoToWorkouts: () => void
}

export default function Dashboard({ onStartWorkout, onGoToWorkouts }: DashboardProps) {
  const { data } = useWorkout()
  const today = new Date()
  const [calMonth, setCalMonth] = useState(today.getMonth())
  const [calYear, setCalYear] = useState(today.getFullYear())

  const workoutDates = useMemo(() => {
    const s = new Set<string>()
    data.completedWorkouts.forEach((w) => s.add(w.date))
    return s
  }, [data.completedWorkouts])

  const calendarDays = useMemo(() => {
    const firstDay = new Date(calYear, calMonth, 1).getDay()
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate()
    const cells: (number | null)[] = []
    for (let i = 0; i < firstDay; i++) cells.push(null)
    for (let d = 1; d <= daysInMonth; d++) cells.push(d)
    return cells
  }, [calMonth, calYear])

  const prevMonth = () => {
    if (calMonth === 0) { setCalMonth(11); setCalYear(calYear - 1) }
    else setCalMonth(calMonth - 1)
  }

  const nextMonth = () => {
    if (calMonth === 11) { setCalMonth(0); setCalYear(calYear + 1) }
    else setCalMonth(calMonth + 1)
  }

  const now = new Date()
  const startOfWeek = new Date(now)
  startOfWeek.setDate(now.getDate() - now.getDay())
  startOfWeek.setHours(0, 0, 0, 0)

  const workoutsThisWeek = data.completedWorkouts.filter(
    (w) => new Date(w.date) >= startOfWeek
  ).length

  const workoutsThisMonth = data.completedWorkouts.filter((w) => {
    const d = new Date(w.date)
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
  }).length

  const totalWorkouts = data.completedWorkouts.length

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-bold text-white">Dashboard</h1>
        <p className="text-sm text-gray-400 mt-1">Track your progress</p>
      </div>

      {/* Quick start */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-white">Quick Start</h2>
          <button
            onClick={onGoToWorkouts}
            className="text-xs text-app-accent font-medium hover:text-app-accent-hover transition-colors"
          >
            View all
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {data.workoutTemplates.slice(0, 4).map((t) => (
            <button
              key={t.id}
              onClick={() => onStartWorkout(t)}
              className="bg-app-surface border border-app-border rounded-2xl p-4 text-left hover:bg-app-hover transition-colors group"
            >
              <div className="flex items-center gap-2 mb-1">
                <Dumbbell size={14} className="text-app-accent" />
                <span className="text-sm font-semibold text-white truncate">{t.name}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-gray-500">
                  {t.exercises.length} exercise{t.exercises.length !== 1 ? 's' : ''}
                </span>
                <Play size={12} className="text-gray-600 group-hover:text-app-accent transition-colors" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-app-surface border border-app-border rounded-2xl p-4 text-center">
          <Flame size={18} className="mx-auto text-app-accent mb-1.5" />
          <div className="text-lg font-bold text-white">{workoutsThisWeek}</div>
          <div className="text-[11px] text-gray-400">This Week</div>
        </div>
        <div className="bg-app-surface border border-app-border rounded-2xl p-4 text-center">
          <CalendarIcon size={18} className="mx-auto text-app-accent mb-1.5" />
          <div className="text-lg font-bold text-white">{workoutsThisMonth}</div>
          <div className="text-[11px] text-gray-400">This Month</div>
        </div>
        <div className="bg-app-surface border border-app-border rounded-2xl p-4 text-center">
          <Dumbbell size={18} className="mx-auto text-app-accent mb-1.5" />
          <div className="text-lg font-bold text-white">{totalWorkouts}</div>
          <div className="text-[11px] text-gray-400">Total</div>
        </div>
      </div>

      {/* Calendar */}
      <div className="bg-app-surface border border-app-border rounded-2xl p-4">
        <div className="flex items-center justify-between mb-4">
          <button onClick={prevMonth} className="p-1.5 rounded-lg hover:bg-app-hover transition-colors">
            <ChevronLeft size={18} className="text-gray-400" />
          </button>
          <span className="text-sm font-semibold text-white">
            {MONTHS[calMonth]} {calYear}
          </span>
          <button onClick={nextMonth} className="p-1.5 rounded-lg hover:bg-app-hover transition-colors">
            <ChevronRight size={18} className="text-gray-400" />
          </button>
        </div>

        <div className="grid grid-cols-7 mb-2">
          {DAYS.map((d) => (
            <div key={d} className="text-center text-[10px] font-medium text-gray-500 py-1">
              {d}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map((day, i) => {
            if (day === null) return <div key={`empty-${i}`} />
            const dateStr = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
            const hasWorkout = workoutDates.has(dateStr)
            const isToday =
              day === today.getDate() &&
              calMonth === today.getMonth() &&
              calYear === today.getFullYear()

            return (
              <div
                key={dateStr}
                className={`aspect-square flex items-center justify-center rounded-lg text-xs font-medium transition-colors ${
                  hasWorkout
                    ? 'bg-app-accent text-[#0a0d14] font-bold'
                    : isToday
                      ? 'ring-1 ring-app-accent text-app-accent'
                      : 'text-gray-400'
                }`}
              >
                {day}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
