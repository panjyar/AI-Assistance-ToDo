/**
 * Functionality: Axios API client for task management endpoints.
 * Date Written: 07 July 2026
 * Owner: Pradip Kumar
 */
import api from './client.js'

export async function getTasks(filters = {}) {
  const params = {}
  if (filters.status && filters.status !== 'All') params.status = filters.status
  if (filters.priority && filters.priority !== 'All') params.priority = filters.priority

  const { data } = await api.get('/tasks', { params })
  return data.data || []
}

export async function createTask(payload) {
  const { data } = await api.post('/tasks', payload)
  return data.data
}

export async function updateTask(id, payload) {
  const { data } = await api.put(`/tasks/${id}`, payload)
  return data.data
}

export async function deleteTask(id) {
  const { data } = await api.delete(`/tasks/${id}`)
  return data.data
}

export async function reorderTasks(tasks) {
  const payload = {
    tasks: tasks.map((task, index) => ({
      id: task._id || task.id,
      order: index,
      status: task.status,
    })),
  }

  const { data } = await api.patch('/tasks/reorder', payload)
  return data.data
}

export async function aiSuggest(title) {
  const { data } = await api.post('/ai/suggest', { title })
  return data.data
}
