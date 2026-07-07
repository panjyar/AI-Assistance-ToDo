/**
 * Functionality: UI component for filtering and sorting tasks.
 * Date Written: 07 July 2026
 * Owner: Pradip Kumar
 */
import { PRIORITY_OPTIONS, STATUS_OPTIONS } from '../utils/constants.js'
import Field, { inputClass } from './Field.jsx'

export default function TaskFilters({ filters, onChange }) {
  function update(name, value) {
    onChange({ ...filters, [name]: value })
  }

  return (
    <div className="glass-card grid gap-3 rounded-3xl p-4 shadow-soft sm:grid-cols-3">
      <Field label="Search">
        <input
          className={inputClass()}
          value={filters.search}
          onChange={(event) => update('search', event.target.value)}
          placeholder="Search title or description"
        />
      </Field>

      <Field label="Status">
        <select className={inputClass()} value={filters.status} onChange={(event) => update('status', event.target.value)}>
          <option>All</option>
          {STATUS_OPTIONS.map((status) => (
            <option key={status}>{status}</option>
          ))}
        </select>
      </Field>

      <Field label="Priority">
        <select className={inputClass()} value={filters.priority} onChange={(event) => update('priority', event.target.value)}>
          <option>All</option>
          {PRIORITY_OPTIONS.map((priority) => (
            <option key={priority}>{priority}</option>
          ))}
        </select>
      </Field>
    </div>
  )
}
