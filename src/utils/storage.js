/**
 * 使用 localStorage 持久化任务列表
 */

import { STORAGE_KEY } from '../constants.js'

/**
 * 从 localStorage 读取任务列表
 * @returns {Array<{ id: string, title: string, timeRange: string, importance: string, urgency: string }>}
 */
export function getTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const data = JSON.parse(raw)
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

/**
 * 将任务列表写入 localStorage
 * @param {Array<{ id: string, title: string, timeRange: string, importance: string, urgency: string }>} tasks
 */
export function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch (e) {
    console.warn('saveTasks failed', e)
  }
}
