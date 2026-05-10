import { getLogs } from '../storage/storage'

export const getTomorrowLoad = (habits) => {
    const logs = getLogs()
    if (logs.length === 0) return habits

    const lastLog = logs[logs.length - 1]
    const skipped = lastLog.skipped || []

    if (skipped.length === 0) return habits

    const extra = skipped.map(h => `MAKE UP: ${h}`)
    return [...habits, ...extra]
}