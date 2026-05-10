import { useNavigate } from "react-router-dom"
import { getLogs, getStreak, saveContract, saveLogs, saveStreak, saveZone } from "../storage/storage"

export default function StreakDeathPage() {
    const navigate = useNavigate()
    const streak = getStreak()
    const logs = getLogs()

    const failures = logs
        .filter(l => l.skipped.length > 0)
        .slice(-5)
        .reverse()

    const handleReSign = () => {
        saveContract(null)
        saveLogs([])
        saveStreak({ current: 0, longest: 0, lastCheckIn: null })
        saveZone("normal")
        navigate("/contract")
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5] flex flex-col p-6 max-w-lg mx-auto">

            {/* Top */}
            <div className="flex-1 flex flex-col items-center justify-center text-center mb-10">
                <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#666666] tracking-widest block mb-6">
                    AEGIS COMMAND — CRITICAL FAILURE
                </span>

                <div className="border border-[#c0392b] p-8 mb-8 w-full">
                    <p className="font-['IBM_Plex_Mono'] text-[10px] text-[#666666] mb-2">STREAK TERMINATED</p>
                    <p className="font-['IBM_Plex_Mono'] font-bold text-6xl text-[#c0392b] mb-4">
                        {streak.longest}D
                    </p>
                    <p className="font-['IBM_Plex_Mono'] text-xs text-[#666666]">
                        LONGEST STREAK RECORDED
                    </p>
                </div>

                <p className="font-['IBM_Plex_Mono'] text-sm text-[#f5f5f5] leading-relaxed mb-2">
                    FAILURE IS RECORDED.
                </p>
                <p className="font-['IBM_Plex_Mono'] text-sm text-[#666666] leading-relaxed">
                    DISCIPLINE IS THE ONLY CURE.
                </p>
            </div>

            {/* Failure Log */}
            {failures.length > 0 && (
                <div className="mb-10">
                    <h2 className="font-['IBM_Plex_Mono'] text-[10px] text-[#666666] tracking-widest uppercase mb-4">
                        PERMANENT FAILURE LOG
                    </h2>
                    <div className="space-y-2">
                        {failures.map((log, i) => (
                            <div key={i} className="border border-[#1f1f1f] bg-[#111111] p-3">
                                <div className="flex justify-between items-center mb-1">
                                    <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#666666]">{log.date}</span>
                                    <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#c0392b]">
                                        {log.skipped.length} FAILED
                                    </span>
                                </div>
                                <p className="font-['IBM_Plex_Mono'] text-xs text-[#f5f5f5]">
                                    {log.skipped.join(", ")}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Re-sign */}
            <button
                onClick={handleReSign}
                className="w-full border border-[#c0392b] text-[#c0392b] py-4 font-['IBM_Plex_Mono'] font-bold text-sm tracking-[0.2em] uppercase hover:bg-[#c0392b] hover:text-white transition-colors"
            >
                RE-SIGN CONTRACT →
            </button>
        </div>
    )
}