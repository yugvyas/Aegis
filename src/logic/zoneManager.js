import { getLogs } from '../storage/storage'

export const calculateZone = () => {
    const logs = getLogs()
    if (logs.length === 0) return 'normal'

    const recent = logs.slice(-3)
    const lastThreeSkipped = recent.filter(log => log.skipped.length > 0 && !log.recovered)

    if (lastThreeSkipped.length >= 3) return 'lockdown'
    if (lastThreeSkipped.length >= 2) return 'red'
    return 'normal'
}