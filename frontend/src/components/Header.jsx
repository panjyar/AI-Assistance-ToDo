/**
 * Functionality: Application header component containing navigation and user controls.
 * Date Written: 07 July 2026
 * Owner: Pradip Kumar
 */
import { LogOut, Sparkles } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'
import Button from './Button.jsx'

export default function Header() {
  const { user, logout } = useAuth()

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-slate-950 text-white shadow-soft">
            <Sparkles size={22} />
          </div>
          <div>
            <h1 className="text-lg font-black tracking-tight text-slate-950 sm:text-xl">TaskFlow AI</h1>
            <p className="text-xs text-slate-500">Plan, prioritize, and ship.</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-semibold text-slate-800">{user?.name || user?.email || 'User'}</p>
            <p className="text-xs text-slate-500">Workspace</p>
          </div>
          <Button variant="ghost" onClick={logout} className="px-3">
            <LogOut size={18} />
            <span className="hidden sm:inline">Logout</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
