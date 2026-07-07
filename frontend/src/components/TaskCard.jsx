/**
 * Functionality: UI component representing an individual task card.
 * Date Written: 07 July 2026
 * Owner: Pradip Kumar
 */
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { CalendarDays, GripVertical, Pencil, Trash2 } from 'lucide-react'
import { PRIORITY_STYLES, STATUS_STYLES } from '../utils/constants.js'
import { formatDate } from '../utils/date.js'

export default function TaskCard({ task, onEdit, onDelete }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task._id || task.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <article
      ref={setNodeRef}
      style={style}
      className={`group rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft ${isDragging ? 'opacity-60 ring-4 ring-slate-200' : ''}`}
    >
      <div className="flex items-start justify-between gap-3">
        <button
          className="mt-0.5 cursor-grab rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 active:cursor-grabbing"
          {...attributes}
          {...listeners}
          aria-label="Drag task"
        >
          <GripVertical size={18} />
        </button>

        <div className="min-w-0 flex-1">
          <h3 className="font-bold leading-snug text-slate-950">{task.title}</h3>
          {task.description && <p className="mt-2 text-sm leading-6 text-slate-500 line-clamp-2">{task.description}</p>}
        </div>

        <div className="flex shrink-0 items-center gap-1 opacity-100 sm:opacity-0 sm:transition sm:group-hover:opacity-100">
          <button onClick={() => onEdit(task)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900" aria-label="Edit task">
            <Pencil size={16} />
          </button>
          <button onClick={() => onDelete(task)} className="rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-600" aria-label="Delete task">
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className={`rounded-full border px-2.5 py-1 text-xs font-bold ${PRIORITY_STYLES[task.priority] || PRIORITY_STYLES.Medium}`}>
          {task.priority}
        </span>
        <span className={`rounded-full border px-2.5 py-1 text-xs font-bold ${STATUS_STYLES[task.status] || STATUS_STYLES['To Do']}`}>
          {task.status}
        </span>
        <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-600">
          <CalendarDays size={13} />
          {formatDate(task.dueDate)}
        </span>
      </div>
    </article>
  )
}
