/**
 * 添加任务表单
 * 日期选择（开始/结束）胶囊样式 + 占位与日历图标；象限 2x2；主按钮 + 取消
 */
import { useState } from 'react'
import { QUADRANT_OPTIONS } from '../constants.js'
import { formatDateRangeForStorage, formatDateForDisplay } from '../utils/dateFormat.js'
import './AddTaskForm.css'

/** 日历图标：轮廓、浅灰，与占位文字一致 */
function CalendarIcon({ className }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  )
}

/** 象限 id 对应的选中态色系（与页面四象限一致，低饱和） */
const QUADRANT_ACCENT = {
  orange: 'rgba(255, 242, 236, 0.95)',
  blue: 'rgba(240, 247, 252, 0.95)',
  green: 'rgba(236, 248, 240, 0.95)',
  purple: 'rgba(246, 242, 252, 0.95)',
}

const defaultForm = {
  title: '',
  startDate: '',
  endDate: '',
  manualTimeRange: '',
  quadrant: 'orange',
}

export default function AddTaskForm({ onSubmit, onCancel }) {
  const [form, setForm] = useState(defaultForm)

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const title = form.title.trim()
    const timeRange = form.manualTimeRange.trim() || formatDateRangeForStorage(form.startDate, form.endDate)
    if (!title) return
    if (!timeRange) return
    const option = QUADRANT_OPTIONS.find((o) => o.id === form.quadrant) || QUADRANT_OPTIONS[0]
    onSubmit({
      title,
      timeRange,
      importance: option.importance,
      urgency: option.urgency,
    })
    setForm(defaultForm)
  }

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <label className="add-task-form__field">
        <span className="add-task-form__label">任务标题</span>
        <input
          type="text"
          className="add-task-form__input"
          placeholder="输入任务名称"
          value={form.title}
          onChange={(e) => handleChange('title', e.target.value)}
          maxLength={100}
        />
      </label>

      <div className="add-task-form__field add-task-form__field--date">
        <span className="add-task-form__label">开始日期</span>
        <div className="add-task-form__date-wrap">
          <span className="add-task-form__date-display" data-empty={!form.startDate}>
            {form.startDate ? formatDateForDisplay(form.startDate) : '选择开始日期'}
          </span>
          <input
            type="date"
            className="add-task-form__date-input"
            value={form.startDate}
            onChange={(e) => handleChange('startDate', e.target.value)}
            aria-label="开始日期"
          />
          <CalendarIcon className="add-task-form__date-icon" />
        </div>
      </div>
      <div className="add-task-form__field add-task-form__field--date">
        <span className="add-task-form__label">结束日期</span>
        <div className="add-task-form__date-wrap">
          <span className="add-task-form__date-display" data-empty={!form.endDate}>
            {form.endDate ? formatDateForDisplay(form.endDate) : '选择结束日期'}
          </span>
          <input
            type="date"
            className="add-task-form__date-input"
            value={form.endDate}
            onChange={(e) => handleChange('endDate', e.target.value)}
            aria-label="结束日期"
          />
          <CalendarIcon className="add-task-form__date-icon" />
        </div>
      </div>
      <div className="add-task-form__field">
        <input
          type="text"
          className="add-task-form__input add-task-form__input--manual"
          placeholder="或手动输入，如 1.15-1.30"
          value={form.manualTimeRange}
          onChange={(e) => handleChange('manualTimeRange', e.target.value)}
        />
      </div>

      <div className="add-task-form__field">
        <span className="add-task-form__label">放入象限</span>
        <div className="add-task-form__quadrant-grid" role="group" aria-label="选择象限">
          {QUADRANT_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              className="add-task-form__quadrant-option"
              data-selected={form.quadrant === opt.id}
              style={
                form.quadrant === opt.id
                  ? { '--quadrant-accent': QUADRANT_ACCENT[opt.id] }
                  : undefined
              }
              onClick={() => handleChange('quadrant', opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="add-task-form__actions">
        {onCancel && (
          <button type="button" className="add-task-form__cancel" onClick={onCancel}>
            取消
          </button>
        )}
        <button type="submit" className="add-task-form__submit">
          添加任务
        </button>
      </div>
    </form>
  )
}
