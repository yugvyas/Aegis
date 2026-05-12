import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import ContractPage from './pages/ContractPage.jsx'
import DashboardPage from './pages/DashboardPage'
import CheckInPage from './pages/CheckInPage'
import GeneralPage from './pages/GeneralPage'
import StreakDeathPage from './pages/StreakDeathPage'
import RecoveryChallengePage from './pages/RecoveryChallengePage'
import { getContract } from './storage/storage'
import { syncMissingDays } from './logic/syncManager'

function App() {
  useEffect(() => {
    syncMissingDays()
  }, [])

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={getContract() ? <Navigate to="/dashboard" /> : <Navigate to="/contract" />} />
        <Route path="/contract" element={<ContractPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/checkin" element={<CheckInPage />} />
        <Route path="/general" element={<GeneralPage />} />
        <Route path="/streak-death" element={<StreakDeathPage />} />
        <Route path="/recovery" element={<RecoveryChallengePage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App