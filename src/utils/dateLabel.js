/** 格式化为“2026年02月21日 星期六” */
export function formatDateWithWeekday(date = new Date()) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
  const w = weekdays[date.getDay()]
  return `${y}年${m}月${d}日 ${w}`
}
