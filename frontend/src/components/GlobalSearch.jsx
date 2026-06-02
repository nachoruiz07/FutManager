import React, { useState, useEffect, useRef } from 'react';
import { Search, User, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const GlobalSearch = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [data, setData] = useState({ players: [], teams: [] });
  const navigate = useNavigate();
  const searchRef = useRef(null);

  useEffect(() => {
    // Basic click-outside to close
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (query.trim() === '') {
      setResults([]);
      setIsOpen(false);
      return;
    }

    if (data.players.length === 0) {
      // Lazy load data on first search
      Promise.all([
        axios.get('http://localhost:8080/api/players'),
        axios.get('http://localhost:8080/api/teams')
      ]).then(([pRes, tRes]) => {
        setData({ players: pRes.data, teams: tRes.data });
      }).catch(() => {});
    } else {
      const q = query.toLowerCase();
      const pRes = data.players.filter(p => p.name.toLowerCase().includes(q) || p.position.toLowerCase().includes(q)).map(p => ({ ...p, type: 'player' })).slice(0, 5);
      const tRes = data.teams.filter(t => t.name.toLowerCase().includes(q)).map(t => ({ ...t, type: 'team' })).slice(0, 3);
      setResults([...pRes, ...tRes]);
      setIsOpen(true);
    }
  }, [query, data]);

  const handleSelect = (item) => {
    setIsOpen(false);
    setQuery('');
    if (item.type === 'player') navigate(`/player/edit/${item.id}`);
    if (item.type === 'team') navigate(`/team/edit/${item.id}`);
  };

  return (
    <div className="search-container" ref={searchRef} style={{ position: 'relative', width: '300px' }}>
      <div style={{ position: 'relative' }}>
        <Search size={18} style={{ position: 'absolute', top: '10px', left: '12px', color: '#888' }} />
        <input
          type="text"
          placeholder="Buscar jugador o equipo..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="form-input"
          style={{ paddingLeft: '40px', width: '100%', marginBottom: 0 }}
        />
      </div>
      
      {isOpen && results.length > 0 && (
        <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: 'var(--card-bg)', zIndex: 100, borderRadius: '8px', boxShadow: '0 10px 25px rgba(0,0,0,0.5)', marginTop: '5px', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
          {results.map((r, i) => (
            <div 
              key={`${r.type}-${r.id}`} 
              onClick={() => handleSelect(r)}
              style={{ padding: '10px 15px', display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', borderBottom: i < results.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}
              onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
              onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
            >
              {r.type === 'player' ? <User size={16} color="#61dafb" /> : <Shield size={16} color="#e74c3c" />}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-color)' }}>{r.name}</span>
                <span style={{ fontSize: '0.75rem', color: '#888' }}>{r.type === 'player' ? r.position : 'Club'}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default GlobalSearch;
