/**
 * 日期与时间范围格式
 * 存储格式：月.日-月.日，如 "1.15-1.30"
 */

/**
 * 将 YYYY-MM-DD 转为 "M.D" 或 "MM.DD"（无前导零，与现有解析一致）
 * @param {string} yyyyMmDd
 * @returns {string}
 */
export function toMonthDay(yyyyMmDd) {
  if (!yyyyMmDd) return ''
  const [y, m, d] = yyyyMmDd.split('-').map(Number)
  if (!m || !d) return ''
  return `${m}.${d}`
}

/**
 * 将 YYYY-MM-DD 转为展示用文案，如 "2026年2月22日"
 * @param {string} yyyyMmDd
 * @returns {string}
 */
export function formatDateForDisplay(yyyyMmDd) {
  if (!yyyyMmDd) return ''
  const [y, m, d] = yyyyMmDd.split('-').map(Number)
  if (!y || !m || !d) return ''
  return `${y}年${m}月${d}日`
}

/**
 * 由开始、结束日期生成存储用时间范围字符串
 * @param {string} startYyyyMmDd - 如 "2025-01-15"
 * @param {string} endYyyyMmDd - 如 "2025-01-30"
 * @returns {string} 如 "1.15-1.30"
 */
export function formatDateRangeForStorage(startYyyyMmDd, endYyyyMmDd) {
  const start = toMonthDay(startYyyyMmDd)
  const end = toMonthDay(endYyyyMmDd)
  if (!start || !end) return ''
  return `${start}-${end}`
}
