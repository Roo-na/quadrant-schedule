/**
 * 单个任务卡片 - 便签风格
 */
import './TaskCard.css'

export default function TaskCard({ task, onDelete }) {
  return (
    <article className="task-card">
      <h4 className="task-card__title">{task.title}</h4>
      <p className="task-card__time">{task.timeRange}</p>
      {onDelete && (
        <button
          type="button"
          className="task-card__delete"
          onClick={() => onDelete(task.id)}
          aria-label="删除"
        >
          ×
        </button>
      )}
    </article>
  )
}
