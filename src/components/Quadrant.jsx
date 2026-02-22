/**
 * 单个象限区域：统一 color token 系统
 * 背景、标题、圆点来自同色阶：同色系深色标题（比背景深 20%–30%），低饱和
 */
import TaskCard from './TaskCard.jsx'
import './Quadrant.css'

/**
 * 四象限统一色阶 token
 * - bg: 卡片背景（低饱和、柔和）
 * - dot: 标题前圆点（同色系、比背景深）
 * - title: 标题与数量文字（同色系深色、比背景深 20%–30%、不刺眼、非纯黑）
 */
const VARIANTS = {
  orange: {
    bg: 'rgba(255, 242, 236, 0.78)',
    dot: 'rgba(175, 145, 132, 0.9)',
    title: 'rgba(130, 100, 90, 0.92)',
    empty: 'rgba(140, 115, 105, 0.7)',
  },
  blue: {
    bg: 'rgba(240, 247, 252, 0.78)',
    dot: 'rgba(125, 155, 185, 0.85)',
    title: 'rgba(85, 115, 145, 0.92)',
    empty: 'rgba(100, 130, 160, 0.7)',
  },
  green: {
    bg: 'rgba(236, 248, 240, 0.78)',
    dot: 'rgba(105, 155, 125, 0.85)',
    title: 'rgba(70, 120, 95, 0.92)',
    empty: 'rgba(85, 135, 110, 0.7)',
  },
  purple: {
    bg: 'rgba(246, 242, 252, 0.78)',
    dot: 'rgba(145, 128, 168, 0.85)',
    title: 'rgba(105, 88, 128, 0.92)',
    empty: 'rgba(120, 105, 148, 0.7)',
  },
}

export default function Quadrant({ variant = 'green', title, tasks, onDeleteTask }) {
  const tokens = VARIANTS[variant] || VARIANTS.green

  return (
    <section
      className="quadrant"
      style={{
        '--quadrant-bg': tokens.bg,
        '--quadrant-dot': tokens.dot,
        '--quadrant-title': tokens.title,
        '--quadrant-empty': tokens.empty,
      }}
    >
      <div className="quadrant__tape" aria-hidden />
      <div className="quadrant__head">
        <h3 className="quadrant__title">
          <span className="quadrant__dot" aria-hidden />
          {title}
        </h3>
        <span className="quadrant__count">{tasks.length}</span>
      </div>
      <div className="quadrant__body">
        {tasks.length === 0 ? (
          <div className="quadrant__empty">
            <span className="quadrant__empty-text">今日留白</span>
            <span className="quadrant__empty-icon" aria-hidden>🌿</span>
          </div>
        ) : (
          <div className="quadrant__list">
            {tasks.map((task) => (
              <TaskCard key={task.id} task={task} onDelete={onDeleteTask} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
