/**
 * Functionality: Main dashboard page displaying the task board.
 * Date Written: 06 July 2026
 * Owner: Pradip Kumar
 */
import { useEffect, useMemo, useState } from 'react'
import { Plus, RefreshCw } from 'lucide-react'
import { createTask, deleteTask, getTasks, reorderTasks, updateTask } from '../api/taskApi.js'
import Button from '../components/Button.jsx'
import EmptyState from '../components/EmptyState.jsx'
import Header from '../components/Header.jsx'
import TaskBoard from '../components/TaskBoard.jsx'
import TaskFilters from '../components/TaskFilters.jsx'
import TaskForm from '../components/TaskForm.jsx'
import AnimatedTaskList from '../components/AnimatedTaskList.jsx'
import { cn } from '../utils/cn.js'

function taskMatchesSearch(task, search) {
  const value = search.trim().toLowerCase()
  if (!value) return true
  return `${task.title || ''} ${task.description || ''}`.toLowerCase().includes(value)
}

export default function DashboardPage() {
  const [tasks, setTasks] = useState([])
  const [filters, setFilters] = useState({ search: '', status: 'All', priority: 'All' })
  const [loading, setLoading] = useState(true)
  const [savingOrder, setSavingOrder] = useState(false)
  const [error, setError] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [viewType, setViewType] = useState('board')

  async function loadTasks() {
    setLoading(true)
    setError('')
    try {
      const data = await getTasks({ status: filters.status, priority: filters.priority })
      setTasks([...data].sort((a, b) => (a.order ?? 0) - (b.order ?? 0)))
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadTasks()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.status, filters.priority])

  const visibleTasks = useMemo(
    () => tasks.filter((task) => taskMatchesSearch(task, filters.search)),
    [tasks, filters.search],
  )

  const stats = useMemo(() => {
    const total = tasks.length
    const done = tasks.filter((task) => task.status === 'Done').length
    const high = tasks.filter((task) => task.priority === 'High').length
    return { total, done, high }
  }, [tasks])

  async function handleCreate(payload) {
    const created = await createTask({ ...payload, order: tasks.length })
    setTasks((current) => [created, ...current])
  }

  async function handleUpdate(payload) {
    const updated = await updateTask(editingTask._id || editingTask.id, payload)
    setTasks((current) => current.map((task) => ((task._id || task.id) === (updated._id || updated.id) ? updated : task)))
    setEditingTask(null)
  }

  async function handleDirectUpdate(id, payload) {
    const updated = await updateTask(id, payload)
    setTasks((current) => current.map((task) => ((task._id || task.id) === (updated._id || updated.id) ? updated : task)))
  }

  async function handleToggle(task) {
    const newStatus = task.status === 'Done' ? 'To Do' : 'Done'
    await handleDirectUpdate(task._id || task.id, { status: newStatus })
  }

  function openCreateForm() {
    setEditingTask(null)
    setFormOpen(true)
  }

  function openEditForm(task) {
    setEditingTask(task)
    setFormOpen(true)
  }

  async function handleDelete(task) {
    const confirmed = window.confirm(`Delete "${task.title}"?`)
    if (!confirmed) return

    const id = task._id || task.id
    const previous = tasks
    setTasks((current) => current.filter((item) => (item._id || item.id) !== id))

    try {
      await deleteTask(id)
    } catch (err) {
      setTasks(previous)
      setError(err.message)
    }
  }

  async function handleTasksChange(nextTasks) {
    const previous = tasks
    const visibleIds = new Set(nextTasks.map((task) => task._id || task.id))
    const hiddenTasks = tasks.filter((task) => !visibleIds.has(task._id || task.id))
    const normalizedVisible = nextTasks.map((task, index) => ({ ...task, order: index }))
    const combined = [...normalizedVisible, ...hiddenTasks].map((task, index) => ({ ...task, order: index }))

    setTasks(combined)
    setSavingOrder(true)
    setError('')

    try {
      await reorderTasks(combined)
    } catch (err) {
      setTasks(previous)
      setError(`Could not save drag-and-drop change: ${err.message}`)
    } finally {
      setSavingOrder(false)
    }
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,#e0f2fe,transparent_28%),radial-gradient(circle_at_bottom_right,#fae8ff,transparent_28%),#f8fafc]">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <section className="mb-6 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-slate-500">Dashboard</p>
            <h1 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">Your task board</h1>
            <p className="mt-2 max-w-2xl text-slate-600">Create tasks, filter by status or priority, and drag cards between columns to update progress.</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex bg-white rounded-lg p-1 border border-slate-200 shadow-sm mr-2">
              <button 
                onClick={() => setViewType('board')}
                className={cn('px-3 py-1.5 rounded-md text-sm font-medium transition-colors', viewType === 'board' ? 'bg-slate-100 text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700')}
              >
                Board
              </button>
              <button 
                onClick={() => setViewType('list')}
                className={cn('px-3 py-1.5 rounded-md text-sm font-medium transition-colors', viewType === 'list' ? 'bg-slate-100 text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700')}
              >
                List
              </button>
            </div>
            <Button variant="secondary" onClick={loadTasks} disabled={loading}>
              <RefreshCw size={17} />
              Refresh
            </Button>
            <Button onClick={openCreateForm}>
              <Plus size={18} />
              New task
            </Button>
          </div>
        </section>

        <section className="mb-6 grid gap-3 sm:grid-cols-3">
          <div className="glass-card rounded-3xl p-5 shadow-soft">
            <p className="text-sm font-semibold text-slate-500">Total tasks</p>
            <p className="mt-2 text-3xl font-black text-slate-950">{stats.total}</p>
          </div>
          <div className="glass-card rounded-3xl p-5 shadow-soft">
            <p className="text-sm font-semibold text-slate-500">Completed</p>
            <p className="mt-2 text-3xl font-black text-slate-950">{stats.done}</p>
          </div>
          <div className="glass-card rounded-3xl p-5 shadow-soft">
            <p className="text-sm font-semibold text-slate-500">High priority</p>
            <p className="mt-2 text-3xl font-black text-slate-950">{stats.high}</p>
          </div>
        </section>

        <div className="mb-6">
          <TaskFilters filters={filters} onChange={setFilters} />
        </div>

        {error && <div className="mb-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">{error}</div>}
        {savingOrder && <div className="mb-5 rounded-2xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-medium text-blue-700">Saving board order...</div>}

        {loading ? (
          <div className="grid gap-4 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="h-[420px] animate-pulse rounded-3xl bg-slate-200/70" />
            ))}
          </div>
        ) : visibleTasks.length ? (
          viewType === 'board' ? (
            <TaskBoard tasks={visibleTasks} onTasksChange={handleTasksChange} onEdit={openEditForm} onDelete={handleDelete} />
          ) : (
            <AnimatedTaskList 
              tasks={visibleTasks} 
              onCreate={handleCreate} 
              onToggle={handleToggle} 
              onDelete={handleDelete} 
              onUpdate={handleDirectUpdate} 
            />
          )
        ) : (
          <EmptyState />
        )}
      </main>

      <TaskForm
        open={formOpen}
        onClose={() => {
          setFormOpen(false)
          setEditingTask(null)
        }}
        editingTask={editingTask}
        onSubmit={editingTask ? handleUpdate : handleCreate}
      />
    </div>
  )
}
