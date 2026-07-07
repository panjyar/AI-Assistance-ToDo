/**
 * Functionality: Main board component for displaying and managing tasks in columns.
 * Date Written: 06 July 2026
 * Owner: Pradip Kumar
 */
import { DndContext, PointerSensor, closestCorners, useSensor, useSensors } from '@dnd-kit/core'
import { arrayMove } from '@dnd-kit/sortable'
import { STATUS_COLUMNS } from '../utils/constants.js'
import TaskColumn from './TaskColumn.jsx'

function getTaskId(task) {
  return task._id || task.id
}

function findTask(tasks, id) {
  return tasks.find((task) => getTaskId(task) === id)
}

function findColumnById(columnId) {
  return STATUS_COLUMNS.find((column) => column.id === columnId)
}

function getColumnForTask(tasks, id) {
  const task = findTask(tasks, id)
  if (!task) return null
  return STATUS_COLUMNS.find((column) => column.value === task.status) || null
}

export default function TaskBoard({ tasks, onTasksChange, onEdit, onDelete }) {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
  )

  async function handleDragEnd(event) {
    const { active, over } = event
    if (!over || active.id === over.id) return

    const activeTask = findTask(tasks, active.id)
    if (!activeTask) return

    const overTask = findTask(tasks, over.id)
    const overColumn = findColumnById(over.id)
    const activeColumn = getColumnForTask(tasks, active.id)
    const targetStatus = overTask?.status || overColumn?.value

    if (!targetStatus) return

    let nextTasks = [...tasks]

    if (activeColumn?.value === targetStatus && overTask) {
      const oldIndex = nextTasks.findIndex((task) => getTaskId(task) === active.id)
      const newIndex = nextTasks.findIndex((task) => getTaskId(task) === over.id)
      nextTasks = arrayMove(nextTasks, oldIndex, newIndex)
    } else {
      nextTasks = nextTasks.map((task) =>
        getTaskId(task) === active.id ? { ...task, status: targetStatus } : task,
      )

      if (overTask) {
        const oldIndex = nextTasks.findIndex((task) => getTaskId(task) === active.id)
        const newIndex = nextTasks.findIndex((task) => getTaskId(task) === over.id)
        nextTasks = arrayMove(nextTasks, oldIndex, newIndex)
      }
    }

    onTasksChange(nextTasks)
  }

  return (
    <DndContext sensors={sensors} collisionDetection={closestCorners} onDragEnd={handleDragEnd}>
      <div className="grid gap-4 lg:grid-cols-3">
        {STATUS_COLUMNS.map((column) => (
          <TaskColumn
            key={column.id}
            column={column}
            tasks={tasks.filter((task) => task.status === column.value)}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </DndContext>
  )
}
