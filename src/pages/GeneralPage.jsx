import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { getLogs, getContract } from "../storage/storage"
import { getTomorrowLoad } from "../logic/consequenceEngine"

export default function GeneralPage() {
    const navigate = useNavigate()
    const [log, setLog] = useState(null)
    const [tomorrowLoad, setTomorrowLoad] = useState([])

    useEffect(() => {
        const logs = getLogs()
        const contract = getContract()
        if (!logs.length) { navigate("/dashboard"); return }
        const latest = logs[logs.length - 1]
        setLog(latest)
        if (contract) setTomorrowLoad(getTomorrowLoad(contract.habits))
    }, [])

    if (!log) return null

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5] p-6 max-w-lg mx-auto pb-28">

            {/* Header */}
            <div className="border-b border-[#1f1f1f] pb-6 mb-10">
                <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#666666] tracking-widest block mb-2">
                    GENERAL AEGIS — DEBRIEF RESPONSE
                </span>
                <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#666666]">
                    {log.date}
                </span>
            </div>

            {/* Response */}
            <div className="mb-12">
                <p className="font-['IBM_Plex_Mono'] text-lg leading-relaxed text-[#f5f5f5]">
                    {log.aegisResponse}
                </p>
            </div>

            {/* Stats */}
            <div className="border border-[#1f1f1f] bg-[#111111] p-4 mb-8">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#666666] block mb-1">COMPLETED</span>
                        <span className="font-['IBM_Plex_Mono'] text-2xl font-bold text-[#2ecc71]">
                            {log.completed.length}
                        </span>
                    </div>
                    <div>
                        <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#666666] block mb-1">FAILED</span>
                        <span className="font-['IBM_Plex_Mono'] text-2xl font-bold text-[#c0392b]">
                            {log.skipped.length}
                        </span>
                    </div>
                </div>
            </div>

            {/* Tomorrow's Orders */}
            <div className="mb-10">
                <h2 className="font-['IBM_Plex_Mono'] font-bold text-xs tracking-widest uppercase mb-4 text-[#666666]">
                    TOMORROW'S ORDERS
                </h2>
                <div className="space-y-2">
                    {tomorrowLoad.map((habit, i) => (
                        <div
                            key={i}
                            className={`border p-3 font-['IBM_Plex_Mono'] text-xs
                ${habit.startsWith("MAKE UP:")
                                    ? "border-[#c0392b]/50 bg-[#c0392b]/5 text-[#c0392b]"
                                    : "border-[#1f1f1f] bg-[#111111] text-[#f5f5f5]"
                                }`}
                        >
                            {habit}
                        </div>
                    ))}
                </div>
            </div>

            {/* Acknowledged */}
            <footer className="fixed bottom-0 left-0 w-full p-4 bg-[#0a0a0a] border-t border-[#1f1f1f]">
                <button
                    onClick={() => navigate("/dashboard")}
                    className="w-full bg-[#111111] border border-[#f5f5f5] text-white py-4 font-['IBM_Plex_Mono'] font-bold text-sm tracking-[0.2em] uppercase hover:bg-[#f5f5f5] hover:text-black transition-colors"
                >
                    ACKNOWLEDGED →
                </button>
            </footer>
        </div>
    )
}