import { LayoutDashboard, Dumbbell, Clock, Database, type LucideIcon } from 'lucide-react'

type View = 'dashboard' | 'workouts' | 'history' | 'data'

interface LayoutProps {
  view: View
  onNavigate: (view: View) => void
  children: React.ReactNode
}

const NAV_ITEMS: { view: View; label: string; Icon: LucideIcon }[] = [
  { view: 'dashboard', label: 'Dashboard', Icon: LayoutDashboard },
  { view: 'workouts', label: 'Workouts', Icon: Dumbbell },
  { view: 'history', label: 'History', Icon: Clock },
  { view: 'data', label: 'Data', Icon: Database },
]

export default function Layout({ view, onNavigate, children }: LayoutProps) {
  return (
    <div className="flex min-h-screen md:h-screen">
      {/* Sidebar — desktop only */}
      <aside className="hidden md:flex w-56 shrink-0 flex-col border-r border-app-border bg-[#0d1018]">
        <div className="px-5 py-6 border-b border-app-border">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-app-accent flex items-center justify-center shrink-0">
              <Dumbbell size={14} className="text-[#0a0d14]" />
            </div>
            <span className="text-sm font-semibold text-white tracking-tight">Workout Tracker</span>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-0.5">
          {NAV_ITEMS.map(({ view: v, label, Icon }) => {
            const active = view === v
            return (
              <button
                key={v}
                onClick={() => onNavigate(v)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  active
                    ? 'bg-app-accent-dim text-app-accent'
                    : 'text-gray-400 hover:text-white hover:bg-app-hover'
                }`}
              >
                <Icon size={16} className={active ? 'text-app-accent' : ''} />
                {label}
              </button>
            )
          })}
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 md:overflow-auto bg-app-bg pb-20 md:pb-0">{children}</main>

      {/* Bottom nav — mobile only */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 flex md:hidden border-t border-app-border bg-[#0d1018]">
        {NAV_ITEMS.map(({ view: v, label, Icon }) => {
          const active = view === v
          return (
            <button
              key={v}
              onClick={() => onNavigate(v)}
              className={`flex-1 flex flex-col items-center gap-1 py-3 text-[10px] font-medium transition-all ${
                active ? 'text-app-accent' : 'text-gray-500'
              }`}
            >
              <Icon size={20} />
              {label}
            </button>
          )
        })}
      </nav>
    </div>
  )
}
