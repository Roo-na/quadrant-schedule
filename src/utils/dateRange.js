/**
 * 时间范围解析与“今日是否在范围内”判断
 * 格式：月.日-月.日，例如 "1.15-1.30" 表示 1月15日 至 1月30日
 */

/**
 * 解析 "1.15-1.30" 为 { startMonth, startDay, endMonth, endDay }
 * @param {string} timeRange - 如 "1.15-1.30"
 * @returns {{ startMonth: number, startDay: number, endMonth: number, endDay: number } | null}
 */
export function parseTimeRange(timeRange) {
  if (!timeRange || typeof timeRange !== 'string') return null
  const parts = timeRange.trim().split('-').map(s => s.trim())
  if (parts.length !== 2) return null

  const parsePart = (str) => {
    const [m, d] = str.split('.').map(Number)
    if (Number.isInteger(m) && Number.isInteger(d) && m >= 1 && m <= 12 && d >= 1 && d <= 31) {
      return { month: m, day: d }
    }
    return null
  }

  const start = parsePart(parts[0])
  const end = parsePart(parts[1])
  if (!start || !end) return null

  return {
    startMonth: start.month,
    startDay: start.day,
    endMonth: end.month,
    endDay: end.day,
  }
}

/**
 * 将 (月, 日) 转为可比较的数值（同一年内顺序），用于区间判断
 * @param {number} month
 * @param {number} day
 */
function toOrdinal(month, day) {
  const daysInMonth = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
  let o = 0
  for (let m = 1; m < month; m++) o += daysInMonth[m - 1]
  return o + day
}

/**
 * 判断“今天”是否落在给定时间范围内
 * 支持跨月范围（如 12.20-1.10）
 * @param {string} timeRange - 如 "1.15-1.30"
 * @param {Date} [today] - 默认当前日期，可用于测试
 * @returns {boolean}
 */
export function isTodayInRange(timeRange, today = new Date()) {
  const parsed = parseTimeRange(timeRange)
  if (!parsed) return false

  const currentMonth = today.getMonth() + 1
  const currentDay = today.getDate()
  const cur = toOrdinal(currentMonth, currentDay)
  const start = toOrdinal(parsed.startMonth, parsed.startDay)
  const end = toOrdinal(parsed.endMonth, parsed.endDay)

  // 同月或顺序区间：start <= cur <= end
  if (start <= end) {
    return cur >= start && cur <= end
  }
  // 跨年区间：例如 12.20-1.10 => start > end，则 12.20~12.31 或 1.1~1.10
  return cur >= start || cur <= end
}
