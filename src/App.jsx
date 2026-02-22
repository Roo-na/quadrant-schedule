/**
 * 四象限日程 - 主应用
 * 仅展示“今天”在时间范围内的任务，按重要×紧急分为四个象限
 */
import { useState, useEffect, useMemo } from 'react'
import { IMPORTANCE, URGENCY } from './constants.js'
import { getTasks, saveTasks } from './utils/storage.js'
import { isTodayInRange } from './utils/dateRange.js'
import { formatDateWithWeekday } from './utils/dateLabel.js'
import Quadrant from './components/Quadrant.jsx'
import AddTaskForm from './components/AddTaskForm.jsx'
import './App.css'

function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

/** 取“今天”需要显示的任务 */
function filterTodayTasks(tasks) {
  return tasks.filter((t) => isTodayInRange(t.timeRange))
}

/** 将任务按四象限分组 */
function groupByQuadrant(tasks) {
  const importantUrgent = []
  const importantNotUrgent = []
  const notImportantUrgent = []
  const notImportantNotUrgent = []
  for (const t of tasks) {
    if (t.importance === IMPORTANCE.IMPORTANT && t.urgency === URGENCY.URGENT) importantUrgent.push(t)
    else if (t.importance === IMPORTANCE.IMPORTANT && t.urgency === URGENCY.NOT_URGENT) importantNotUrgent.push(t)
    else if (t.importance === IMPORTANCE.NOT_IMPORTANT && t.urgency === URGENCY.URGENT) notImportantUrgent.push(t)
    else notImportantNotUrgent.push(t)
  }
  return { importantUrgent, importantNotUrgent, notImportantUrgent, notImportantNotUrgent }
}

export default function App() {
  const [tasks, setTasks] = useState([])
  const [addModalOpen, setAddModalOpen] = useState(false)

  useEffect(() => {
    setTasks(getTasks())
  }, [])

  useEffect(() => {
    if (tasks.length === 0 && getTasks().length === 0) return
    saveTasks(tasks)
  }, [tasks])

  const todayTasks = useMemo(() => filterTodayTasks(tasks), [tasks])
  const quadrants = useMemo(() => groupByQuadrant(todayTasks), [todayTasks])
  const dateLabel = useMemo(() => formatDateWithWeekday(), [])

  const handleAddTask = (payload) => {
    setTasks((prev) => [
      ...prev,
      {
        id: generateId(),
        title: payload.title,
        timeRange: payload.timeRange,
        importance: payload.importance,
        urgency: payload.urgency,
      },
    ])
    setAddModalOpen(false)
  }

  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <div className="app">
      <header className="app__header">
        <div className="app__header-left">
          <h1 className="app__title">今日日程</h1>
          <p className="app__date">{dateLabel}</p>
        </div>
        <button
          type="button"
          className="app__add-btn"
          onClick={() => setAddModalOpen(true)}
        >
          <span className="app__add-btn-icon">+</span>
          添加任务
        </button>
      </header>

      <main className="app__main">
        <div className="app__grid">
          <Quadrant
            variant="orange"
            title="重要且紧急"
            tasks={quadrants.importantUrgent}
            onDeleteTask={handleDeleteTask}
          />
          <Quadrant
            variant="blue"
            title="重要不紧急"
            tasks={quadrants.importantNotUrgent}
            onDeleteTask={handleDeleteTask}
          />
          <Quadrant
            variant="green"
            title="不重要但紧急"
            tasks={quadrants.notImportantUrgent}
            onDeleteTask={handleDeleteTask}
          />
          <Quadrant
            variant="purple"
            title="不重要不紧急"
            tasks={quadrants.notImportantNotUrgent}
            onDeleteTask={handleDeleteTask}
          />
        </div>
      </main>

      {addModalOpen && (
        <div className="app__modal-overlay" onClick={() => setAddModalOpen(false)}>
          <div className="app__modal" onClick={(e) => e.stopPropagation()}>
            <div className="app__modal-header">
              <h2 className="app__modal-title">添加任务</h2>
              <button
                type="button"
                className="app__modal-close"
                onClick={() => setAddModalOpen(false)}
                aria-label="关闭"
              >
                ×
              </button>
            </div>
            <AddTaskForm onSubmit={handleAddTask} onCancel={() => setAddModalOpen(false)} />
          </div>
        </div>
      )}
    </div>
  )
}
