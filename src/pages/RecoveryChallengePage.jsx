import { useNavigate } from "react-router-dom"
import { getLogs, getContract, saveZone } from "../storage/storage"

export default function RecoveryChallengePage() {
    const navigate = useNavigate()
    const logs = getLogs()
    const contract = getContract()

    const recentSkipped = logs
        .slice(-3)
        .flatMap(l => l.skipped)
        .filter((v, i, a) => a.indexOf(v) === i)

    const challenges = recentSkipped.length > 0
        ? recentSkipped.map(h => `COMPLETE DOUBLE SESSION OF: ${h}. NO STOPPING. NO EXCUSES.`)
        : ["COMPLETE A FULL DAY OF ALL DIRECTIVES. NO EXCEPTIONS."]

    const handleVerify = () => {
        const currentLogs = getLogs()
        const updatedLogs = currentLogs.map((log, index) => {
            if (index >= currentLogs.length - 3 && log.skipped.length > 0) {
                return { ...log, recovered: true }
            }
            return log
        })
        import("../storage/storage").then(({ saveLogs }) => {
            saveLogs(updatedLogs)
            saveZone("normal")
            navigate("/dashboard")
        })
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5] flex flex-col p-6 max-w-lg mx-auto"
            style={{ boxShadow: "inset 0 0 0 3px #c0392b" }}
        >

            {/* Header */}
            <div className="border-b border-[#c0392b] pb-6 mb-10">
                <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#c0392b] tracking-widest block mb-2">
                    AEGIS COMMAND — LOCKDOWN ACTIVE
                </span>
                <h1 className="font-['IBM_Plex_Mono'] font-bold text-3xl tracking-tight uppercase text-[#c0392b]">
                    LOCKDOWN PROTOCOL INITIATED
                </h1>
            </div>

            {/* Message */}
            <div className="mb-10">
                <p className="font-['IBM_Plex_Mono'] text-sm text-[#666666] mb-6 leading-relaxed">
                    YOU HAVE FAILED 3 CONSECUTIVE DAYS. COMMAND ACCESS IS RESTRICTED UNTIL RECOVERY MISSION IS COMPLETE.
                </p>

                <h2 className="font-['IBM_Plex_Mono'] text-[10px] text-[#666666] tracking-widest uppercase mb-4">
                    RECOVERY MISSION
                </h2>

                <div className="space-y-3">
                    {challenges.map((challenge, i) => (
                        <div
                            key={i}
                            className="border border-[#c0392b] bg-[#c0392b]/5 p-4"
                        >
                            <p className="font-['IBM_Plex_Mono'] text-sm text-[#f5f5f5] leading-relaxed">
                                {challenge}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Contract reminder */}
            {contract && (
                <div className="border border-[#1f1f1f] bg-[#111111] p-4 mb-10">
                    <span className="font-['IBM_Plex_Mono'] text-[10px] text-[#666666] block mb-2">
                        YOUR ORIGINAL OBJECTIVE
                    </span>
                    <p className="font-['IBM_Plex_Mono'] text-xs text-[#f5f5f5]">{contract.goal}</p>
                </div>
            )}

            <div className="flex-1" />

            {/* Verify */}
            <button
                onClick={handleVerify}
                className="w-full bg-[#c0392b] text-white py-4 font-['IBM_Plex_Mono'] font-bold text-sm tracking-[0.2em] uppercase hover:bg-[#e74c3c] transition-colors"
            >
                SUBMIT VERIFICATION →
            </button>
        </div>
    )
}