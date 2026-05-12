import { getContract, getLogs, saveLogs, getStreak, saveStreak, saveZone } from '../storage/storage';
import { calculateZone } from './zoneManager';
import { getLocalDateStr } from '../utils/dates';
import { calculateLoad } from './consequenceEngine';

export const syncMissingDays = () => {
    const contract = getContract();
    if (!contract) return;
    
    const logs = getLogs();
    const startDate = new Date(contract.startDate);
    const today = new Date();
    
    startDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    
    let lastLogDate;
    if (logs.length > 0) {
        const parts = logs[logs.length - 1].date.split('-');
        lastLogDate = new Date(parts[0], parts[1] - 1, parts[2]);
        lastLogDate.setHours(0, 0, 0, 0);
    } else {
        lastLogDate = new Date(startDate);
        lastLogDate.setDate(lastLogDate.getDate() - 1);
    }
    
    const newLogs = [...logs];
    let changed = false;
    
    lastLogDate.setDate(lastLogDate.getDate() + 1);
    
    while (lastLogDate < today) {
        const dStr = getLocalDateStr(lastLogDate);
        
        if (!newLogs.find(l => l.date === dStr)) {
            const prevLog = newLogs.length > 0 ? newLogs[newLogs.length - 1] : null;
            const loadForDay = calculateLoad(contract.habits, prevLog);
            
            newLogs.push({
                date: dStr,
                completed: [],
                skipped: loadForDay,
                reflection: "SYSTEM: MISSED CHECK-IN",
                zone: 'normal',
                aegisResponse: "You failed to even report. Everything compounds."
            });
            changed = true;
        }
        lastLogDate.setDate(lastLogDate.getDate() + 1);
    }
    
    if (changed) {
        saveLogs(newLogs);
        const zone = calculateZone();
        saveZone(zone);
        
        const streak = getStreak();
        streak.current = 0;
        saveStreak(streak);
    }
}
