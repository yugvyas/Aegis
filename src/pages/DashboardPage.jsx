import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { getContract, getLogs, getStreak, getZone } from "../storage/storage"
import { getWeaknessInsights } from "../logic/patternDetector"
import { getCurrentLoad } from "../logic/consequenceEngine"
import { getLocalDateStr } from "../utils/dates"

export default function DashboardPage() {
    const navigate = useNavigate()
    const [contract, setContract] = useState(null)
    const [logs, setLogs] = useState([])
    const [streak, setStreak] = useState({ current: 0, longest: 0 })
    const [zone, setZone] = useState("normal")
    const [insights, setInsights] = useState([])

    useEffect(() => {
        const c = getContract()
        if (!c) { navigate("/contract"); return }
        setContract(c)
        const l = getLogs()
        setLogs(l)
        setStreak(getStreak())
        setZone(getZone())
        setInsights(getWeaknessInsights())
    }, [])

    if (!contract) return null

    const startDate = new Date(contract.startDate)
    startDate.setHours(0,0,0,0)
    const todayDate = new Date()
    todayDate.setHours(0,0,0,0)
    const dayNumber = Math.floor((todayDate - startDate) / (1000 * 60 * 60 * 24)) + 1

    const last7 = Array.from({ length: 7 }, (_, i) => {
        const d = new Date()
        d.setDate(d.getDate() - (6 - i))
        const dateStr = getLocalDateStr(d)
        const log = logs.find(l => l.date === dateStr)
        if (!log) return { status: "pending" }
        if (log.skipped.length === 0) return { status: "complete" }
        return { status: "failed" }
    })

    const zoneColor = {
        normal: "#2ecc71",
        red: "#e74c3c",
        lockdown: "#c0392b"
    }[zone]

    const zoneLabel = {
        normal: "NORMAL — OPERATIONAL",
        red: "RED ZONE — HOSTILE",
        lockdown: "LOCKDOWN — CRITICAL"
    }[zone]

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5] p-4 max-w-lg mx-auto pb-28">

            {/* Header */}
            <header className="flex justify-between items-center border-b border-[#1f1f1f] pb-4 mb-6">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[#c0392b] flex items-center justify-center rotate-45">
                        <span className="-rotate-45 font-bold text-[10px] font-['IBM_Plex_Mono']">A</span>
                    </div>
                    <h1 className="font-['IBM_Plex_Mono'] font-bold text-lg tracking-tight uppercase">
                        AEGIS COMMAND
                    </h1>
                </div>
                <div className="border border-[#1f1f1f] px-3 py-1 bg-[#111111]">
                    <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#666666] block">STREAK</span>
                    <span className="font-['IBM_Plex_Mono'] text-lg font-bold">{streak.current}D</span>
                </div>
            </header>

            {/* Zone indicator */}
            {zone !== "normal" && (
                <div
                    className="border p-3 mb-6 flex justify-between items-center"
                    style={{ borderColor: zoneColor, backgroundColor: `${zoneColor}10` }}
                >
                    <span
                        className="font-['IBM_Plex_Mono'] text-xs font-bold tracking-widest"
                        style={{ color: zoneColor }}
                    >
                        {zoneLabel}
                    </span>
                    {zone === "lockdown" && (
                        <button
                            onClick={() => navigate("/recovery")}
                            className="text-[10px] font-['IBM_Plex_Mono'] border border-[#c0392b] text-[#c0392b] px-2 py-1 hover:bg-[#c0392b] hover:text-white transition-colors"
                        >
                            RECOVER
                        </button>
                    )}
                </div>
            )}

            {/* 7 Day Timeline */}
            <section className="border border-[#1f1f1f] bg-[#111111] p-4 mb-6">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="font-['IBM_Plex_Mono'] font-bold text-xs tracking-widest uppercase">
                        7-DAY TIMELINE
                    </h2>
                    <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#666666]">DAY {dayNumber}/{contract.commitmentDays}</span>
                </div>
                <div className="grid grid-cols-7 gap-1 h-16">
                    {last7.map((item, i) => (
                        <div
                            key={i}
                            className={`border flex items-center justify-center text-xs font-['IBM_Plex_Mono']
                ${item.status === "complete" ? "border-[#2ecc71] bg-[#2ecc71]/10 text-[#2ecc71]" : ""}
                ${item.status === "failed" ? "border-[#c0392b] bg-[#c0392b]/20 text-[#c0392b]" : ""}
                ${item.status === "pending" ? "border-[#1f1f1f] text-[#333333]" : ""}
              `}
                        >
                            {item.status === "complete" && "✓"}
                            {item.status === "failed" && "✕"}
                            {item.status === "pending" && "·"}
                        </div>
                    ))}
                </div>
            </section>

            {/* Identity Wall */}
            <section className="border border-[#1f1f1f] bg-[#111111] p-4 mb-6">
                <h2 className="font-['IBM_Plex_Mono'] font-bold text-xs tracking-widest uppercase mb-4">
                    IDENTITY // STATUS
                </h2>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#666666] block mb-2">DAY 1 OBJECTIVE</span>
                        <p className="font-['IBM_Plex_Mono'] text-xs text-[#f5f5f5] leading-relaxed">{contract.goal}</p>
                    </div>
                    <div>
                        <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#666666] block mb-2">CURRENT STATS</span>
                        <p className="font-['IBM_Plex_Mono'] text-xs text-[#f5f5f5]">STREAK: {streak.current}D</p>
                        <p className="font-['IBM_Plex_Mono'] text-xs text-[#f5f5f5]">BEST: {streak.longest}D</p>
                        <p className="font-['IBM_Plex_Mono'] text-xs text-[#f5f5f5]">LOGS: {logs.length}</p>
                    </div>
                </div>
            </section>

            {/* Today's Missions */}
            <section className="mb-6">
                <h2 className="font-['IBM_Plex_Mono'] font-bold text-xs tracking-widest uppercase mb-4">
                    TODAY'S DIRECTIVES
                </h2>
                <div className="space-y-2">
                    {getCurrentLoad(contract.habits).map((habit, i) => {
                        const todayStr = getLocalDateStr()
                        const todayLog = logs.find(l => l.date === todayStr)
                        const isComplete = todayLog?.completed?.includes(habit)
                        const isFailed = todayLog?.skipped?.includes(habit)
                        return (
                            <div
                                key={i}
                                className={`border p-3 flex justify-between items-center
                  ${isComplete ? "border-[#2ecc71]/30 bg-[#2ecc71]/5" : ""}
                  ${isFailed ? "border-[#c0392b]/30 bg-[#c0392b]/5" : ""}
                  ${!isComplete && !isFailed ? "border-[#1f1f1f] bg-[#111111]" : ""}
                `}
                            >
                                <span className={`font-['IBM_Plex_Mono'] text-xs ${isComplete ? "line-through text-[#666666]" : ""}`}>
                                    {habit}
                                </span>
                                <span className={`font-['IBM_Plex_Mono'] text-[10px] border px-2 py-0.5
                  ${isComplete ? "border-[#2ecc71] text-[#2ecc71]" : ""}
                  ${isFailed ? "border-[#c0392b] text-[#c0392b]" : ""}
                  ${!isComplete && !isFailed ? "border-[#666666] text-[#666666]" : ""}
                `}>
                                    {isComplete ? "VERIFIED" : isFailed ? "FAILED" : "PENDING"}
                                </span>
                            </div>
                        )
                    })}
                </div>
            </section>

            {/* Weakness Insights */}
            {insights.length > 0 && (
                <section className="border border-[#1f1f1f] bg-[#111111] p-4 mb-6">
                    <h2 className="font-['IBM_Plex_Mono'] font-bold text-xs tracking-widest uppercase mb-3 text-[#c0392b]">
                        WEAKNESS REPORT
                    </h2>
                    {insights.map((insight, i) => (
                        <p key={i} className="font-['IBM_Plex_Mono'] text-xs text-[#666666] mb-2">{insight}</p>
                    ))}
                </section>
            )}

            {/* Bottom Button */}
            {zone !== "lockdown" && (
                <footer className="fixed bottom-0 left-0 w-full p-4 bg-[#0a0a0a] border-t border-[#1f1f1f]">
                    <button
                        onClick={() => navigate("/checkin")}
                        className="w-full bg-[#c0392b] text-white py-4 font-['IBM_Plex_Mono'] font-bold text-sm tracking-[0.2em] uppercase hover:bg-[#e74c3c] transition-colors"
                    >
                        SUBMIT NIGHTLY DEBRIEF →
                    </button>
                </footer>
            )}
        </div>
    )
}