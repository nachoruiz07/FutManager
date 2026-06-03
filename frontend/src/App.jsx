import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Users, Shield, LayoutGrid, Activity, Info, Zap } from 'lucide-react';

import PlayersPage from './pages/PlayersPage';
import PlayerForm from './pages/PlayerForm';
import TeamsPage from './pages/TeamsPage';
import TeamForm from './pages/TeamForm';
import SquadPage from './pages/SquadPage';
import DiagnosticDashboard from './pages/DiagnosticDashboard';
import ProjectInfo from './pages/ProjectInfo';
import DashboardPage from './pages/DashboardPage';
import GlobalSearch from './components/GlobalSearch';
import { ToastProvider } from './components/Toast';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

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
      <NavItem to="/" icon={<LayoutGrid size={20} />} label="Dashboard" />
      <NavItem to="/players" icon={<Users size={20} />} label="Players" />
      <NavItem to="/teams" icon={<Shield size={20} />} label="Clubs" />
      <NavItem to="/plantilla" icon={<Activity size={20} />} label="Plantilla" />
      <NavItem to="/tests" icon={<Zap size={20} />} label="Tests & Diagnóstico" />
      <NavItem to="/about" icon={<Info size={20} />} label="Acerca del Proyecto" />
    </nav>
  );
};

function App() {
  return (
    <ToastProvider>
      <Router>
        <div className="app-container">
          <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h1 className="title gradient-text animate-fade-in" style={{ margin: 0 }}>
              EA FC Manager
            </h1>
            <GlobalSearch />
          </header>
          
          <Navigation />

          <main className="animate-fade-in" style={{ animationDelay: '0.2s', position: 'relative', zIndex: 1 }}>
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/players" element={<PlayersPage />} />
              <Route path="/player/new" element={<PlayerForm />} />
              <Route path="/player/edit/:id" element={<PlayerForm />} />
              
              <Route path="/teams" element={<TeamsPage />} />
              <Route path="/team/new" element={<TeamForm />} />
              <Route path="/team/edit/:id" element={<TeamForm />} />

              <Route path="/plantilla" element={<SquadPage />} />
              <Route path="/tests" element={<DiagnosticDashboard />} />
              <Route path="/about" element={<ProjectInfo />} />
            </Routes>
          </main>
        </div>
        <ToastContainer theme="dark" position="bottom-right" />
      </Router>
    </ToastProvider>
  );
}

export default App;
