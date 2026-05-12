import { getLogs } from '../storage/storage'

export const getWeaknessInsights = () => {
    const logs = getLogs()
    if (logs.length < 7) return []

    const skipCount = {}
    logs.forEach(log => {
        log.skipped.forEach(habit => {
            const baseHabit = habit.replace(/^MAKE UP: /, '')
            skipCount[baseHabit] = (skipCount[baseHabit] || 0) + 1
        })
    })

    return Object.entries(skipCount)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([habit, count]) => `You skipped "${habit}" ${count} times. Fix it or accept failure.`)
}