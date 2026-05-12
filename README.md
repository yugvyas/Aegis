# AEGIS // COMMAND & CONTROL

**Discipline is not a feeling. It is a contract.**

Aegis is a high-stakes consistency engine designed for those who fail because of a lack of consequences. Most apps forgive; Aegis remembers. It is a brutal, honest coach built into a web interface.

## THE CORE PROTOCOLS

### 01. THE CONTRACT
You don't "sign up." You sign a binding agreement. 
- **Objective:** One clear, non-negotiable goal.
- **Directives:** Minimum 3 daily non-negotiable habits.
- **Commitment:** 30, 60, or 90 day lock-in.

### 02. THE CONSEQUENCE ENGINE
Failure yesterday is your burden today.
- If you fail a habit, it is automatically added to tomorrow's load as a **MAKE UP** task.
- Miss it again, and it compounds. The system does not reset. It adjusts to your failure by increasing the pressure.

### 03. THE ZONE SYSTEM
The UI reflects your level of discipline:
- **NORMAL:** Operational. Green status.
- **RED ZONE:** 2 consecutive days of failure. The UI becomes hostile.
- **LOCKDOWN:** 3 consecutive days of failure. Normal use is restricted. You must complete a **RECOVERY CHALLENGE** based on your specific failures to regain access.

### 04. SYNC & ACCOUNTABILITY
- **Auto-Failure:** If you fail to check in (even if you don't open the app), Aegis logs it as a total failure for that day. 
- **Pattern Detector:** After 7 days, the system identifies which specific habits you are avoiding most and tells you directly. "Fix it or accept failure."
- **Streak Death:** Breaking a streak isn't just a number reset. It's a recorded failure in your permanent log. You must re-sign the contract to proceed.

## TECHNICAL ARCHITECTURE

- **Frontend:** React (Vite)
- **Styling:** Tailwind CSS (Brutalist HUD aesthetic)
- **State/Storage:** LocalStorage (Persistent local-first)
- **Logic:**
    - `consequenceEngine.js`: Handles makeup task injection and compounding.
    - `zoneManager.js`: Calculates UI hostility based on failure history.
    - `syncManager.js`: Detects and logs missed check-ins automatically.
    - `patternDetector.js`: Analyzes failure logs for habit-specific weaknesses.

## GETTING STARTED

```bash
# Install dependencies
npm install

# Run the command center
npm run dev
```

---

**REPORT BACK TOMORROW. NO EXCUSES.**
