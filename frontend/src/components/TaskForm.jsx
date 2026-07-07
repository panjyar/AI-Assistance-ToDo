/**
 * Functionality: Form component for creating or editing tasks, including AI suggestions.
 * Date Written: 06 July 2026
 * Owner: Pradip Kumar
 */
import { useEffect, useMemo, useState } from 'react'
import { Sparkles, X } from 'lucide-react'
import { aiSuggest } from '../api/taskApi.js'
import { PRIORITY_OPTIONS, STATUS_OPTIONS } from '../utils/constants.js'
import { toInputDate } from '../utils/date.js'
import Button from './Button.jsx'
import Field, { inputClass } from './Field.jsx'

const initialState = {
  title: '',
  description: '',
  dueDate: '',
  priority: 'Medium',
  status: 'To Do',
}

export default function TaskForm({ open, onClose, onSubmit, editingTask }) {
  const [form, setForm] = useState(initialState)
  const [submitting, setSubmitting] = useState(false)
  const [suggesting, setSuggesting] = useState(false)
  const [error, setError] = useState('')
  const [aiMessage, setAiMessage] = useState('')

  const isEditing = Boolean(editingTask)

  useEffect(() => {
    if (!open) return

    if (editingTask) {
      setForm({
        title: editingTask.title || '',
        description: editingTask.description || '',
        dueDate: toInputDate(editingTask.dueDate),
        priority: editingTask.priority || 'Medium',
        status: editingTask.status || 'To Do',
      })
    } else {
      setForm(initialState)
    }

    setError('')
    setAiMessage('')
  }, [open, editingTask])

  const canSuggest = useMemo(() => form.title.trim().length >= 3, [form.title])

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function handleSuggest() {
    if (!canSuggest) {
      setAiMessage('Type at least 3 characters in the title first.')
      return
    }

    setSuggesting(true)
    setAiMessage('')
    setError('')

    try {
      const suggestion = await aiSuggest(form.title.trim())
      setForm((current) => ({
        ...current,
        description: suggestion.description || current.description,
        priority: suggestion.priority || current.priority,
      }))
      setAiMessage('AI suggestion added. You can edit it before saving.')
    } catch (err) {
      setError(err.message)
    } finally {
      setSuggesting(false)
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (!form.title.trim()) {
      setError('Title is required.')
      return
    }

    setSubmitting(true)
    try {
      await onSubmit({
        title: form.title.trim(),
        description: form.description.trim(),
        dueDate: form.dueDate || null,
        priority: form.priority,
        status: form.status,
      })
      onClose()
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/40 p-0 backdrop-blur-sm sm:items-center sm:p-4">
      <div className="w-full max-w-2xl rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl">
        <div className="flex items-start justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
          <div>
            <h2 className="text-xl font-black tracking-tight text-slate-950">{isEditing ? 'Edit task' : 'Create task'}</h2>
            <p className="mt-1 text-sm text-slate-500">Add details, choose a priority, and save it to your board.</p>
          </div>
          <button onClick={onClose} className="rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-5 py-5 sm:px-6">
          {error && <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">{error}</div>}
          {aiMessage && <div className="rounded-2xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm font-medium text-blue-700">{aiMessage}</div>}

          <Field label="Task title">
            <div className="flex gap-2">
              <input
                className={inputClass()}
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Example: fix login bug"
              />
              {!isEditing && (
                <Button type="button" variant="secondary" onClick={handleSuggest} loading={suggesting} disabled={!canSuggest} className="shrink-0">
                  <Sparkles size={17} />
                  <span className="hidden sm:inline">AI Suggest</span>
                </Button>
              )}
            </div>
          </Field>

          <Field label="Description">
            <textarea
              className={inputClass('min-h-28 resize-none')}
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Write what needs to be done..."
            />
          </Field>

          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Due date">
              <input className={inputClass()} type="date" name="dueDate" value={form.dueDate} onChange={handleChange} />
            </Field>

            <Field label="Priority">
              <select className={inputClass()} name="priority" value={form.priority} onChange={handleChange}>
                {PRIORITY_OPTIONS.map((priority) => (
                  <option key={priority} value={priority}>{priority}</option>
                ))}
              </select>
            </Field>

            <Field label="Status">
              <select className={inputClass()} name="status" value={form.status} onChange={handleChange}>
                {STATUS_OPTIONS.map((status) => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </Field>
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
            <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
            <Button type="submit" loading={submitting}>{isEditing ? 'Save changes' : 'Create task'}</Button>
          </div>
        </form>
      </div>
    </div>
  )
}
