/**
 * Functionality: UI component displayed when there are no tasks or data to show.
 * Date Written: 07 July 2026
 * Owner: Pradip Kumar
 */
import { ClipboardList } from 'lucide-react'

export default function EmptyState() {
  return (
    <div className="glass-card rounded-3xl p-10 text-center shadow-soft">
      <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-slate-950 text-white">
        <ClipboardList size={26} />
      </div>
      <h3 className="text-lg font-bold text-slate-950">No tasks yet</h3>
      <p className="mt-2 text-sm text-slate-500">Create your first task or use AI Suggest to turn a rough idea into a clear task.</p>
    </div>
  )
}
