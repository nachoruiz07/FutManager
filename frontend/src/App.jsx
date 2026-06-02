import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Users, Shield, LayoutGrid } from 'lucide-react';

import PlayersPage from './pages/PlayersPage';
import PlayerForm from './pages/PlayerForm';
import TeamsPage from './pages/TeamsPage';
import TeamForm from './pages/TeamForm';
import SquadPage from './pages/SquadPage';
import { ToastProvider } from './components/Toast';

const NavItem = ({ to, icon, label }) => {
  const location = useLocation();
  const isActive = (location.pathname.startsWith(to) && to !== '/') || location.pathname === to;
  return (
    <Link to={to} className={`nav-item ${isActive ? 'active' : ''}`}>
      <span style={{ display: 'flex', alignItems: 'center' }}>{icon}</span> {label}
    </Link>
  );
};

const Navigation = () => {
  return (
    <nav className="nav animate-fade-in" style={{ animationDelay: '0.1s' }}>
      <NavItem to="/" icon={<Users size={20} />} label="Players" />
      <NavItem to="/teams" icon={<Shield size={20} />} label="Clubs" />
      <NavItem to="/plantilla" icon={<LayoutGrid size={20} />} label="Plantilla" />
    </nav>
  );
};

function App() {
  return (
    <ToastProvider>
      <Router>
        <div className="app-container">
          <h1 className="title gradient-text animate-fade-in">
            EA FC Manager
          </h1>
          
          <Navigation />

          <main className="animate-fade-in" style={{ animationDelay: '0.2s', position: 'relative', zIndex: 1 }}>
            <Routes>
              <Route path="/" element={<PlayersPage />} />
              <Route path="/player/new" element={<PlayerForm />} />
              <Route path="/player/edit/:id" element={<PlayerForm />} />
              
              <Route path="/teams" element={<TeamsPage />} />
              <Route path="/team/new" element={<TeamForm />} />
              <Route path="/team/edit/:id" element={<TeamForm />} />

              <Route path="/plantilla" element={<SquadPage />} />
            </Routes>
          </main>
        </div>
      </Router>
    </ToastProvider>
  );
}

export default App;
