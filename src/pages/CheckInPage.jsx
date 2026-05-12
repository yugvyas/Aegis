import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { getContract, getLogs, saveLogs, getStreak, saveStreak, saveZone } from "../storage/storage"
import { calculateZone } from "../logic/zoneManager"
import { getLocalDateStr } from "../utils/dates"
import { getCurrentLoad } from "../logic/consequenceEngine"

export default function CheckInPage() {
    const navigate = useNavigate()
    const contract = getContract()
    const [statuses, setStatuses] = useState({})
    const [reflection, setReflection] = useState("")

    if (!contract) { navigate("/contract"); return null }

    const mark = (habit, status) => {
        setStatuses(prev => ({ ...prev, [habit]: status }))
    }

    const currentLoad = getCurrentLoad(contract.habits)

    const handleSubmit = () => {
        if (Object.keys(statuses).length < currentLoad.length) return
        if (!reflection.trim()) return

        const today = getLocalDateStr()
        const completed = currentLoad.filter(h => statuses[h] === "complete")
        const skipped = currentLoad.filter(h => statuses[h] === "failed")

        const newLog = {
            date: today,
            completed,
            skipped,
            reflection: reflection.trim(),
            zone: calculateZone(),
            aegisResponse: generateResponse(completed, skipped, reflection)
        }

        const logs = getLogs()
        const existing = logs.findIndex(l => l.date === today)
        if (existing >= 0) logs[existing] = newLog
        else logs.push(newLog)
        saveLogs(logs)

        const streak = getStreak()
        const lastCheckIn = streak.lastCheckIn
        const yesterday = new Date()
        yesterday.setDate(yesterday.getDate() - 1)
        const yesterdayStr = getLocalDateStr(yesterday)

        let newCurrent = 0
        if (skipped.length === 0) {
            if (lastCheckIn === today) newCurrent = streak.current
            else if (lastCheckIn === yesterdayStr) newCurrent = streak.current + 1
            else newCurrent = 1
        }

        const wasStreak = streak.current > 0 && newCurrent === 0
        const newStreak = {
            current: newCurrent,
            longest: Math.max(streak.longest, newCurrent),
            lastCheckIn: today
        }
        saveStreak(newStreak)

        const newLogs = getLogs()
        const zone = calculateZone()
        saveZone(zone)

        if (wasStreak) navigate("/streak-death")
        else navigate("/general")
    }

    const allMarked = currentLoad.every(h => statuses[h])
    const canSubmit = allMarked && reflection.trim()

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5] p-6 max-w-lg mx-auto pb-28">

            {/* Header */}
            <div className="border-b border-[#1f1f1f] pb-6 mb-8">
                <button
                    onClick={() => navigate("/dashboard")}
                    className="font-['IBM_Plex_Mono'] text-xs text-[#666666] mb-4 block hover:text-[#f5f5f5] transition-colors"
                >
                    ← BACK
                </button>
                <h1 className="font-['IBM_Plex_Mono'] font-bold text-3xl tracking-tight uppercase mb-2">
                    NIGHTLY DEBRIEF
                </h1>
                <p className="text-[#666666] text-sm font-['Inter']">
                    {getLocalDateStr()} — No excuses. Just facts.
                </p>
            </div>

            {/* Habits */}
            <div className="mb-8">
                <label className="font-['IBM_Plex_Mono'] text-xs text-[#666666] tracking-widest uppercase block mb-4">
                    MARK EACH DIRECTIVE
                </label>
                <div className="space-y-3">
                    {currentLoad.map((habit, i) => (
                        <div key={i} className={`border p-4 ${habit.startsWith("MAKE UP:") ? "border-[#c0392b] bg-[#c0392b]/5" : "border-[#1f1f1f] bg-[#111111]"}`}>
                            <p className={`font-['IBM_Plex_Mono'] text-sm mb-3 ${habit.startsWith("MAKE UP:") ? "text-[#c0392b] font-bold" : ""}`}>{habit}</p>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => mark(habit, "complete")}
                                    className={`flex-1 py-2 font-['IBM_Plex_Mono'] text-xs font-bold border transition-colors
                    ${statuses[habit] === "complete"
                                            ? "bg-[#2ecc71] border-[#2ecc71] text-black"
                                            : "border-[#1f1f1f] text-[#666666] hover:border-[#2ecc71] hover:text-[#2ecc71]"
                                        }`}
                                >
                                    COMPLETE
                                </button>
                                <button
                                    onClick={() => mark(habit, "failed")}
                                    className={`flex-1 py-2 font-['IBM_Plex_Mono'] text-xs font-bold border transition-colors
                    ${statuses[habit] === "failed"
                                            ? "bg-[#c0392b] border-[#c0392b] text-white"
                                            : "border-[#1f1f1f] text-[#666666] hover:border-[#c0392b] hover:text-[#c0392b]"
                                        }`}
                                >
                                    FAILED
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Reflection */}
            <div className="mb-10">
                <label className="font-['IBM_Plex_Mono'] text-xs text-[#666666] tracking-widest uppercase block mb-3">
                    ONE HONEST SENTENCE. NO EXCUSES.
                </label>
                <input
                    value={reflection}
                    onChange={(e) => setReflection(e.target.value)}
                    placeholder="WHAT HAPPENED TODAY..."
                    className="w-full bg-[#111111] border border-[#1f1f1f] text-[#f5f5f5] p-4 font-['IBM_Plex_Mono'] text-sm focus:outline-none focus:border-[#c0392b] transition-colors placeholder-[#333333]"
                />
            </div>

            {/* Submit */}
            <footer className="fixed bottom-0 left-0 w-full p-4 bg-[#0a0a0a] border-t border-[#1f1f1f]">
                <button
                    onClick={handleSubmit}
                    disabled={!canSubmit}
                    className="w-full bg-[#c0392b] text-white py-4 font-['IBM_Plex_Mono'] font-bold text-sm tracking-[0.2em] uppercase disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#e74c3c] transition-colors"
                >
                    SUBMIT TO GENERAL →
                </button>
            </footer>
        </div>
    )
}

function generateResponse(completed, skipped, reflection) {
    if (skipped.length === 0) {
        return `All directives completed. Streak maintained. Don't mistake today's execution for tomorrow's guarantee. Same standards. No exceptions. Report back tomorrow.`
    }
    if (skipped.length >= completed.length) {
        return `${skipped.length} directives failed. That is not a bad day — that is a pattern forming. "${skipped.join(", ")}" — these were skipped. Tomorrow's load has been increased. No negotiation. Execute or fall further behind.`
    }
    return `Partial execution. ${completed.length} completed, ${skipped.length} failed. "${skipped.join(", ")}" will be added to tomorrow's load. You reflected: "${reflection}". Words mean nothing. Actions tomorrow will.`
}