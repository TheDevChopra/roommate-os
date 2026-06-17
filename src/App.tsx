import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Quests from './pages/Quests';
import Fridge from './pages/Fridge';
import Vault from './pages/Vault';
import House from './pages/House';
import Onboarding from './pages/Onboarding';
import './App.css';

// We will create these as dummy components in House.tsx or separately.
import PetDashboard from './pages/house/PetDashboard';
import Economy from './pages/house/Economy';
import Achievements from './pages/house/Achievements';
import Elections from './pages/house/Elections';
import Finance from './pages/house/Finance';
import Oracle from './pages/house/Oracle';
import MoodCenter from './pages/house/MoodCenter';
import Leaderboard from './pages/house/Leaderboard';
import Settings from './pages/house/Settings';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/home" replace />} />
          <Route path="home" element={<Home />} />
          <Route path="quests" element={<Quests />} />
          <Route path="fridge" element={<Fridge />} />
          <Route path="vault" element={<Vault />} />
          
          <Route path="house">
            <Route index element={<House />} />
            <Route path="pet" element={<PetDashboard />} />
            <Route path="economy" element={<Economy />} />
            <Route path="achievements" element={<Achievements />} />
            <Route path="elections" element={<Elections />} />
            <Route path="finance" element={<Finance />} />
            <Route path="oracle" element={<Oracle />} />
            <Route path="mood" element={<MoodCenter />} />
            <Route path="leaderboard" element={<Leaderboard />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
