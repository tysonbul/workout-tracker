import { useRef, useState } from 'react'
import { Download, Upload, Trash2, CheckCircle, AlertTriangle } from 'lucide-react'
import { useWorkout } from '../context/WorkoutContext'
import type { AppData } from '../types'

export default function DataManagement() {
  const { data, replaceData, clearAllData } = useWorkout()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const [showClearConfirm, setShowClearConfirm] = useState(false)

  const handleExport = () => {
    const json = JSON.stringify(data, null, 2)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `workout-tracker-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    setStatus({ type: 'success', message: 'Data exported successfully' })
  }

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (ev) => {
      try {
        const imported = JSON.parse(ev.target?.result as string) as AppData
        if (!imported.exerciseLibrary || !imported.workoutTemplates || !imported.completedWorkouts) {
          throw new Error('Invalid data format')
        }
        replaceData(imported)
        setStatus({ type: 'success', message: 'Data imported successfully' })
      } catch {
        setStatus({ type: 'error', message: 'Failed to import — invalid file format' })
      }
    }
    reader.readAsText(file)
    // Reset the input so the same file can be re-imported
    e.target.value = ''
  }

  const handleClear = () => {
    clearAllData()
    setShowClearConfirm(false)
    setStatus({ type: 'success', message: 'All data cleared' })
  }

  return (
    <div className="p-4 md:p-8 max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-bold text-white">Data</h1>
        <p className="text-sm text-gray-400 mt-1">Export, import, or clear your data</p>
      </div>

      {status && (
        <div
          className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm ${
            status.type === 'success'
              ? 'bg-app-accent-dim border-app-accent/30 text-app-accent'
              : 'bg-red-500/10 border-red-500/30 text-red-400'
          }`}
        >
          {status.type === 'success' ? <CheckCircle size={16} /> : <AlertTriangle size={16} />}
          {status.message}
        </div>
      )}

      {/* Stats summary */}
      <div className="bg-app-surface border border-app-border rounded-2xl p-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Exercises in library</span>
          <span className="text-white font-medium">{data.exerciseLibrary.length}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Workout templates</span>
          <span className="text-white font-medium">{data.workoutTemplates.length}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Completed workouts</span>
          <span className="text-white font-medium">{data.completedWorkouts.length}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-3">
        <button
          onClick={handleExport}
          className="w-full flex items-center gap-3 bg-app-surface border border-app-border rounded-2xl px-4 py-3.5 hover:bg-app-hover transition-colors"
        >
          <div className="w-9 h-9 rounded-xl bg-app-accent-dim flex items-center justify-center shrink-0">
            <Download size={16} className="text-app-accent" />
          </div>
          <div className="text-left">
            <div className="text-sm font-semibold text-white">Export Data</div>
            <div className="text-[11px] text-gray-500">Download all data as JSON</div>
          </div>
        </button>

        <button
          onClick={() => fileInputRef.current?.click()}
          className="w-full flex items-center gap-3 bg-app-surface border border-app-border rounded-2xl px-4 py-3.5 hover:bg-app-hover transition-colors"
        >
          <div className="w-9 h-9 rounded-xl bg-app-accent-dim flex items-center justify-center shrink-0">
            <Upload size={16} className="text-app-accent" />
          </div>
          <div className="text-left">
            <div className="text-sm font-semibold text-white">Import Data</div>
            <div className="text-[11px] text-gray-500">Restore from a JSON backup</div>
          </div>
        </button>

        <button
          onClick={() => setShowClearConfirm(true)}
          className="w-full flex items-center gap-3 bg-app-surface border border-app-border rounded-2xl px-4 py-3.5 hover:bg-app-hover transition-colors"
        >
          <div className="w-9 h-9 rounded-xl bg-red-500/10 flex items-center justify-center shrink-0">
            <Trash2 size={16} className="text-red-400" />
          </div>
          <div className="text-left">
            <div className="text-sm font-semibold text-white">Clear All Data</div>
            <div className="text-[11px] text-gray-500">Reset to defaults — cannot be undone</div>
          </div>
        </button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleImport}
        className="hidden"
      />

      {/* Clear confirmation */}
      {showClearConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowClearConfirm(false)} />
          <div className="relative bg-app-surface border border-app-border rounded-2xl p-6 w-full max-w-sm space-y-4">
            <h3 className="text-base font-bold text-white">Clear all data?</h3>
            <p className="text-sm text-gray-400">
              This will delete all your workout history and custom templates. Default exercises
              and preset workouts will be restored.
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="flex-1 py-2.5 rounded-xl border border-app-border text-sm font-medium text-gray-400 hover:bg-app-hover transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleClear}
                className="flex-1 py-2.5 rounded-xl bg-red-500 text-white text-sm font-semibold hover:bg-red-600 transition-all"
              >
                Clear Everything
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
