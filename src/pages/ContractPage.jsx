import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { saveContract } from "../storage/storage"

export default function ContractPage() {
    const navigate = useNavigate()
    const [goal, setGoal] = useState("")
    const [habitInput, setHabitInput] = useState("")
    const [habits, setHabits] = useState([])
    const [days, setDays] = useState(30)

    const addHabit = () => {
        if (habitInput.trim() === "") return
        if (habits.length >= 6) return
        setHabits([...habits, habitInput.trim().toUpperCase()])
        setHabitInput("")
    }

    const removeHabit = (index) => {
        setHabits(habits.filter((_, i) => i !== index))
    }

    const handleCommit = () => {
        if (!goal.trim() || habits.length < 3) return
        saveContract({
            goal: goal.trim().toUpperCase(),
            habits,
            startDate: new Date().toISOString(),
            commitmentDays: days
        })
        navigate("/dashboard")
    }

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f5] p-6 max-w-lg mx-auto">

            {/* Header */}
            <div className="border-b border-[#1f1f1f] pb-6 mb-8">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-[#c0392b] flex items-center justify-center rotate-45">
                        <span className="-rotate-45 font-bold text-[10px] font-['IBM_Plex_Mono']">A</span>
                    </div>
                    <span className="font-['IBM_Plex_Mono'] text-xs text-[#666666] tracking-widest">AEGIS COMMAND</span>
                </div>
                <h1 className="font-['IBM_Plex_Mono'] font-bold text-3xl tracking-tight uppercase mb-2">
                    SIGN THE CONTRACT
                </h1>
                <p className="text-[#666666] text-sm font-['Inter']">
                    You don't get to quit. You get to execute.
                </p>
            </div>

            {/* Goal */}
            <div className="mb-8">
                <label className="font-['IBM_Plex_Mono'] text-xs text-[#666666] tracking-widest uppercase block mb-3">
                    STATE YOUR OBJECTIVE
                </label>
                <textarea
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    placeholder="DEFINE YOUR OBJECTIVE..."
                    rows={3}
                    className="w-full bg-[#111111] border border-[#1f1f1f] text-[#f5f5f5] p-4 font-['IBM_Plex_Mono'] text-sm resize-none focus:outline-none focus:border-[#c0392b] transition-colors placeholder-[#333333]"
                />
            </div>

            {/* Habits */}
            <div className="mb-8">
                <label className="font-['IBM_Plex_Mono'] text-xs text-[#666666] tracking-widest uppercase block mb-3">
                    DAILY DIRECTIVES — MIN 3, MAX 6 ({habits.length}/6)
                </label>
                <div className="flex gap-2 mb-4">
                    <input
                        value={habitInput}
                        onChange={(e) => setHabitInput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && addHabit()}
                        placeholder="ENTER HABIT..."
                        className="flex-1 bg-[#111111] border border-[#1f1f1f] text-[#f5f5f5] p-3 font-['IBM_Plex_Mono'] text-sm focus:outline-none focus:border-[#c0392b] transition-colors placeholder-[#333333]"
                    />
                    <button
                        onClick={addHabit}
                        disabled={habits.length >= 6}
                        className="bg-[#1f1f1f] border border-[#1f1f1f] text-[#f5f5f5] px-4 font-['IBM_Plex_Mono'] text-sm font-bold hover:border-[#f5f5f5] transition-colors disabled:opacity-30"
                    >
                        + ADD
                    </button>
                </div>
                <div className="flex flex-wrap gap-2">
                    {habits.map((habit, i) => (
                        <div
                            key={i}
                            className="flex items-center gap-2 bg-[#111111] border border-[#1f1f1f] px-3 py-2"
                        >
                            <span className="font-['IBM_Plex_Mono'] text-xs">{habit}</span>
                            <button
                                onClick={() => removeHabit(i)}
                                className="text-[#c0392b] font-bold text-xs hover:text-[#e74c3c] transition-colors"
                            >
                                ×
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Commitment Days */}
            <div className="mb-10">
                <label className="font-['IBM_Plex_Mono'] text-xs text-[#666666] tracking-widest uppercase block mb-3">
                    COMMITMENT DURATION
                </label>
                <div className="flex gap-2">
                    {[30, 60, 90].map((d) => (
                        <button
                            key={d}
                            onClick={() => setDays(d)}
                            className={`flex-1 py-3 font-['IBM_Plex_Mono'] font-bold text-sm border transition-colors
                ${days === d
                                    ? "bg-[#c0392b] border-[#c0392b] text-white"
                                    : "bg-[#111111] border-[#1f1f1f] text-[#666666] hover:border-[#f5f5f5] hover:text-[#f5f5f5]"
                                }`}
                        >
                            {d} DAYS
                        </button>
                    ))}
                </div>
            </div>

            {/* Commit Button */}
            <button
                onClick={handleCommit}
                disabled={!goal.trim() || habits.length < 3}
                className="w-full bg-[#c0392b] text-white py-4 font-['IBM_Plex_Mono'] font-bold text-sm tracking-[0.2em] uppercase disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#e74c3c] transition-colors"
            >
                I COMMIT →
            </button>

            {!goal.trim() || habits.length < 3 ? (
                <p className="text-[#666666] text-xs font-['IBM_Plex_Mono'] text-center mt-3">
                    {habits.length < 3 ? `ADD ${3 - habits.length} MORE DIRECTIVE(S) TO PROCEED` : "STATE YOUR OBJECTIVE TO PROCEED"}
                </p>
            ) : null}
        </div>
    )
}