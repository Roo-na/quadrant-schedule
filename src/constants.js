/**
 * 四象限日程 - 常量定义
 */

/** 任务重要性 */
export const IMPORTANCE = {
  IMPORTANT: 'important',
  NOT_IMPORTANT: 'not_important',
}

/** 任务紧急性 */
export const URGENCY = {
  URGENT: 'urgent',
  NOT_URGENT: 'not_urgent',
}

/** 象限选择器选项：id、文案、对应 importance + urgency */
export const QUADRANT_OPTIONS = [
  { id: 'orange', label: '重要且紧急', importance: 'important', urgency: 'urgent' },
  { id: 'blue', label: '重要不紧急', importance: 'important', urgency: 'not_urgent' },
  { id: 'green', label: '不重要但紧急', importance: 'not_important', urgency: 'urgent' },
  { id: 'purple', label: '不重要不紧急', importance: 'not_important', urgency: 'not_urgent' },
]

/** localStorage 存储 key */
export const STORAGE_KEY = 'quadrant-schedule-tasks'
