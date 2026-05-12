import { getLogs } from '../storage/storage'
import { getLocalDateStr } from '../utils/dates'

export const calculateLoad = (habits, log) => {
    if (!log || !log.skipped || log.skipped.length === 0) return habits
    const extra = log.skipped.map(h => `MAKE UP: ${h}`)
    return [...habits, ...extra]
}

export const getCurrentLoad = (habits) => {
    const logs = getLogs()
    const todayStr = getLocalDateStr()
    const priorLogs = logs.filter(l => l.date < todayStr)
    const lastLog = priorLogs.length > 0 ? priorLogs[priorLogs.length - 1] : null
    return calculateLoad(habits, lastLog)
}

export const getTomorrowLoad = (habits) => {
    const logs = getLogs()
    const todayStr = getLocalDateStr()
    const relevantLogs = logs.filter(l => l.date <= todayStr)
    const lastLog = relevantLogs.length > 0 ? relevantLogs[relevantLogs.length - 1] : null
    return calculateLoad(habits, lastLog)
}