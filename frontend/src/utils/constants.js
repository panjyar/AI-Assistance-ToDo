/**
 * Functionality: Defines application-wide constant values and configurations.
 * Date Written: 07 July 2026
 * Owner: Pradip Kumar
 */
export const STATUS_OPTIONS = ['To Do', 'In Progress', 'Done']
export const PRIORITY_OPTIONS = ['Low', 'Medium', 'High']

export const STATUS_COLUMNS = [
  {
    id: 'todo',
    label: 'To Do',
    value: 'To Do',
    hint: 'Planned work',
  },
  {
    id: 'in-progress',
    label: 'In Progress',
    value: 'In Progress',
    hint: 'Currently active',
  },
  {
    id: 'done',
    label: 'Done',
    value: 'Done',
    hint: 'Completed work',
  },
]

export const PRIORITY_STYLES = {
  Low: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Medium: 'bg-amber-50 text-amber-700 border-amber-200',
  High: 'bg-rose-50 text-rose-700 border-rose-200',
}

export const STATUS_STYLES = {
  'To Do': 'bg-slate-100 text-slate-700 border-slate-200',
  'In Progress': 'bg-blue-50 text-blue-700 border-blue-200',
  Done: 'bg-violet-50 text-violet-700 border-violet-200',
}
