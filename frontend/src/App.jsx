import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import PlayersPage from './pages/PlayersPage';
import PlayerForm from './pages/PlayerForm';
import TeamsPage from './pages/TeamsPage';
import TeamForm from './pages/TeamForm';

const NavItem = ({ to, icon, label }) => {
  const location = useLocation();
  const isActive = location.pathname.startsWith(to) && to !== '/' || location.pathname === to;
  return (
    <Link to={to} className={`nav-item ${isActive ? 'active' : ''}`}>
      {icon} {label}
    </Link>
  );
};

const Navigation = () => {
  return (
    <nav className="nav animate-fade-in">
      <NavItem to="/" icon="⚽" label="Players" />
      <NavItem to="/teams" icon="🛡️" label="Teams" />
    </nav>
  );
};

function App() {
  return (
    <Router>
      <div className="app-container">
        <h1 className="title gradient-text animate-fade-in" style={{ animationDelay: '0.1s' }}>
          FUT Manager 2026
        </h1>
        
        <Navigation />

        <main className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <Routes>
            <Route path="/" element={<PlayersPage />} />
            <Route path="/player/new" element={<PlayerForm />} />
            <Route path="/player/edit/:id" element={<PlayerForm />} />
            
            <Route path="/teams" element={<TeamsPage />} />
            <Route path="/team/new" element={<TeamForm />} />
            <Route path="/team/edit/:id" element={<TeamForm />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
