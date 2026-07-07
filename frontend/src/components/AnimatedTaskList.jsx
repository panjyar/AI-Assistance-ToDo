/**
 * Functionality: React component for rendering a list of tasks with smooth animations.
 * Date Written: 07 July 2026
 * Owner: Pradip Kumar
 */
import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Calendar, AlertCircle } from 'lucide-react'
import { cn } from '../utils/cn.js'
import { formatDate } from '../utils/date.js'

export default function AnimatedTaskList({
  tasks,
  onCreate,
  onToggle,
  onDelete,
  onUpdate,
  className
}) {
  const [input, setInput] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editingText, setEditingText] = useState('')
  const [transitioningItem, setTransitioningItem] = useState(null)
  
  const inputRef = useRef(null)
  const listRef = useRef(null)

  const handleAdd = () => {
    if (input.trim()) {
      const inputRect = inputRef.current?.getBoundingClientRect()
      const listRect = listRef.current?.getBoundingClientRect()

      if (inputRect && listRect) {
        const startY = inputRect.top - listRect.top
        const text = input.trim()

        // Call parent onCreate
        onCreate({ title: text, status: 'To Do', priority: 'Medium' })

        // Set transitioning state to show the flying element
        setTransitioningItem({
          text,
          startY,
        })

        setInput('')

        // Clear transitioning state after animation completes
        setTimeout(() => {
          setTransitioningItem(null)
        }, 400)
      }
    }
  }

  const handleDoubleClick = (task) => {
    setEditingId(task._id || task.id)
    setEditingText(task.title)
  }

  const saveEdit = () => {
    if (editingText.trim() && editingId) {
      onUpdate(editingId, { title: editingText.trim() })
    }
    setEditingId(null)
    setEditingText('')
  }

  const handleEditKeyDown = (e) => {
    if (e.key === 'Enter') {
      saveEdit()
    } else if (e.key === 'Escape') {
      setEditingId(null)
      setEditingText('')
    }
  }

  const priorityColors = {
    Low: 'bg-slate-100 text-slate-600',
    Medium: 'bg-blue-100 text-blue-700',
    High: 'bg-rose-100 text-rose-700',
  }

  return (
    <div className={cn('w-full mx-auto relative glass-card rounded-2xl shadow-soft overflow-hidden bg-white/60', className)}>
      {/* Input Section */}
      <div className="flex gap-0 border-b border-slate-200 relative bg-white/40">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          placeholder="Add a new task..."
          className={cn(
            'flex-1 bg-transparent px-6 py-4 text-slate-900 placeholder:text-slate-400 focus:outline-none transition-colors font-medium',
            transitioningItem && 'text-transparent'
          )}
        />
        <button
          onClick={handleAdd}
          className="px-6 border-l border-slate-200 hover:bg-slate-50 transition-colors duration-200 text-slate-600 font-semibold"
        >
          Add
        </button>
      </div>

      {/* Todo List */}
      <div ref={listRef} className="divide-y divide-slate-100 relative bg-white/30">
        <AnimatePresence>
          {transitioningItem && (
            <motion.div
              initial={{
                y: transitioningItem.startY,
                opacity: 1,
              }}
              animate={{
                y: 0,
                opacity: 1,
              }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              transition={{
                duration: 0.4,
                ease: [0.4, 0, 0.2, 1],
              }}
              className="absolute left-0 right-0 flex items-center gap-0 pointer-events-none z-10 bg-white"
            >
              <div className="w-14 h-14 border-r border-slate-100" />
              <div className="flex-1 px-6 py-4">
                <span className="text-slate-900 font-medium">{transitioningItem.text}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="popLayout">
          {tasks.map((task) => {
            const isCompleted = task.status === 'Done'
            const taskId = task._id || task.id
            const isTransitioning = transitioningItem?.text === task.title

            return (
              <motion.div
                key={taskId}
                layout
                initial={{
                  opacity: isTransitioning ? 0 : 0,
                  height: 0,
                }}
                animate={{
                  opacity: 1,
                  height: 'auto',
                  transition: {
                    opacity: { duration: 0.2, delay: isTransitioning ? 0.4 : 0 },
                    height: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
                  },
                }}
                exit={{
                  x: -100,
                  opacity: 0,
                  height: 0,
                  transition: {
                    x: { duration: 0.3, ease: [0.4, 0, 1, 1] },
                    opacity: { duration: 0.2 },
                    height: { duration: 0.2, delay: 0.3 },
                  },
                }}
                className="group flex items-stretch gap-0 hover:bg-slate-50 transition-all duration-200 overflow-hidden"
              >
                {/* Checkbox */}
                <button
                  onClick={() => onToggle(task)}
                  className="flex items-center justify-center w-14 border-r border-slate-100 transition-colors flex-shrink-0"
                >
                  <div
                    className={cn(
                      'w-5 h-5 rounded border-2 transition-all duration-300 flex items-center justify-center',
                      isCompleted 
                        ? 'border-indigo-500 bg-indigo-500 text-white' 
                        : 'border-slate-300 text-transparent hover:border-indigo-400'
                    )}
                  >
                    <Check size={14} strokeWidth={3} />
                  </div>
                </button>

                {/* Content */}
                <div 
                  className="flex-1 px-6 py-4 flex flex-col justify-center min-w-0" 
                  onDoubleClick={() => handleDoubleClick(task)}
                >
                  {editingId === taskId ? (
                    <input
                      type="text"
                      value={editingText}
                      onChange={(e) => setEditingText(e.target.value)}
                      onKeyDown={handleEditKeyDown}
                      onBlur={saveEdit}
                      autoFocus
                      className="w-full bg-transparent text-slate-900 focus:outline-none border-b border-indigo-400 py-1"
                    />
                  ) : (
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={cn(
                          'text-slate-800 font-medium transition-all duration-300 truncate',
                          isCompleted && 'opacity-50 line-through decoration-slate-400/50'
                        )}
                      >
                        {task.title}
                      </span>
                      
                      {/* Badges */}
                      <div className={cn("flex items-center gap-3 flex-shrink-0 transition-opacity", isCompleted && 'opacity-50')}>
                        {task.dueDate && (
                          <div className="flex items-center gap-1.5 text-xs text-slate-500">
                            <Calendar size={14} />
                            <span>{formatDate(task.dueDate)}</span>
                          </div>
                        )}
                        {task.priority && (
                          <span className={cn(
                            'px-2.5 py-1 text-xs font-semibold rounded-full flex items-center gap-1.5',
                            priorityColors[task.priority] || priorityColors.Medium
                          )}>
                            {task.priority === 'High' && <AlertCircle size={12} />}
                            {task.priority}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                  
                  {!editingId && task.description && (
                     <p className={cn(
                       "mt-1 text-sm text-slate-500 line-clamp-1 transition-all",
                       isCompleted && 'opacity-50'
                     )}>
                       {task.description}
                     </p>
                  )}
                </div>

                {/* Delete Button */}
                <button
                  onClick={() => onDelete(task)}
                  className="w-14 border-l border-slate-100 opacity-0 group-hover:opacity-100 hover:bg-rose-50 hover:text-rose-600 transition-all duration-200 flex items-center justify-center text-slate-400 flex-shrink-0"
                  title="Delete task"
                >
                  <span className="text-xl">×</span>
                </button>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>

      {/* Stats footer if no tasks */}
      {tasks.length === 0 && (
        <div className="px-6 py-8 text-center text-sm text-slate-500 bg-white/30">
          No tasks found in this view. Add one above!
        </div>
      )}
    </div>
  )
}
