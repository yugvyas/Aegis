export const getContract = () => JSON.parse(localStorage.getItem('aegis_contract'))
export const saveContract = (data) => localStorage.setItem('aegis_contract', JSON.stringify(data))
export const getLogs = () => JSON.parse(localStorage.getItem('aegis_logs')) || []
export const saveLogs = (logs) => localStorage.setItem('aegis_logs', JSON.stringify(logs))
export const getStreak = () => JSON.parse(localStorage.getItem('aegis_streak')) || { current: 0, longest: 0, lastCheckIn: null }
export const saveStreak = (data) => localStorage.setItem('aegis_streak', JSON.stringify(data))
export const getZone = () => localStorage.getItem('aegis_zone') || 'normal'
export const saveZone = (zone) => localStorage.setItem('aegis_zone', zone)