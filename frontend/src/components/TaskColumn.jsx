/**
 * Functionality: Column component for grouping tasks by status.
 * Date Written: 06 July 2026
 * Owner: Pradip Kumar
 */
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { useDroppable } from '@dnd-kit/core'
import TaskCard from './TaskCard.jsx'

export default function TaskColumn({ column, tasks, onEdit, onDelete }) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id })

  return (
    <section ref={setNodeRef} className={`min-h-[420px] rounded-3xl border border-slate-200 bg-slate-100/70 p-3 transition ${isOver ? 'ring-4 ring-slate-300' : ''}`}>
      <div className="mb-3 flex items-center justify-between px-2 py-1">
        <div>
          <h2 className="text-sm font-black uppercase tracking-wide text-slate-800">{column.label}</h2>
          <p className="text-xs text-slate-500">{column.hint}</p>
        </div>
        <span className="grid h-8 min-w-8 place-items-center rounded-full bg-white px-2 text-sm font-black text-slate-700 shadow-sm">
          {tasks.length}
        </span>
      </div>

      <SortableContext items={tasks.map((task) => task._id || task.id)} strategy={verticalListSortingStrategy}>
        <div className="space-y-3">
          {tasks.map((task) => (
            <TaskCard key={task._id || task.id} task={task} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </div>
      </SortableContext>
    </section>
  )
}
