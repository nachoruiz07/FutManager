import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPlayers, deletePlayer, getTeams } from '../api/client';
import FUTCard from '../components/FUTCard';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { useToast } from '../components/Toast';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const PlayersPage = () => {
  const [players, setPlayers] = useState([]);
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [playersRes, teamsRes] = await Promise.all([
        getPlayers(),
        getTeams()
      ]);
      setPlayers(playersRes.data);
      setTeams(teamsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
      showToast('Error loading database', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Quicksell this player?')) {
      try {
        await deletePlayer(id);
        showToast('Player removed from club', 'success');
        fetchData();
      } catch (error) {
        showToast('Failed to quicksell player', 'error');
        console.error('Error deleting player:', error);
      }
    }
  };

  const totalPlayers = players.length;
  const avgRating = totalPlayers > 0 ? Math.round(players.reduce((acc, p) => acc + p.rating, 0) / totalPlayers) : 0;
  const totalTeams = teams.length;

  const topPlayers = [...players].sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 5).map(p => ({ name: p.name, rating: p.rating || 85 }));
  const teamRatings = teams.map(t => {
    const tPlayers = players.filter(p => p.teamId === t.id || p.teamName === t.name);
    const avg = tPlayers.length > 0 ? tPlayers.reduce((sum, p) => sum + (p.rating || 85), 0) / tPlayers.length : 0;
    return { name: t.name, rating: Math.round(avg) };
  }).sort((a, b) => b.rating - a.rating).slice(0, 5);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{ background: 'rgba(10, 12, 18, 0.9)', border: '1px solid var(--border)', padding: '10px', borderRadius: '8px' }}>
          <p style={{ margin: 0, fontWeight: 'bold' }}>{payload[0].payload.name}</p>
          <p style={{ margin: 0, color: 'var(--primary-gold)' }}>Rating: {payload[0].value}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div>
      <div className="dashboard-grid animate-fade-in" style={{ marginBottom: '1.5rem' }}>
        <div className="dash-card">
          <div className="value">{totalPlayers}</div>
          <div className="label">Total Players</div>
        </div>
        <div className="dash-card">
          <div className="value">{avgRating}</div>
          <div className="label">Avg Club Rating</div>
        </div>
        <div className="dash-card">
          <div className="value">{totalTeams}</div>
          <div className="label">Registered Clubs</div>
        </div>
      </div>

      {!loading && players.length > 0 && (
        <div className="dashboard-grid animate-fade-in" style={{ gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '3rem' }}>
          <div className="dash-card" style={{ padding: '20px' }}>
            <h3 style={{ marginBottom: '15px' }}>Top Jugadores (Valoración)</h3>
            <div style={{ width: '100%', height: 200 }}>
              <ResponsiveContainer>
                <BarChart data={topPlayers} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <XAxis type="number" domain={[0, 99]} hide />
                  <YAxis type="category" dataKey="name" stroke="#8b949e" width={100} tick={{fill: '#f8f9fa', fontSize: 12}} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="rating" radius={[0, 4, 4, 0]}>
                    {topPlayers.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 0 ? 'var(--primary-gold)' : '#3498db'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="dash-card" style={{ padding: '20px' }}>
            <h3 style={{ marginBottom: '15px' }}>Top Equipos (Media)</h3>
            <div style={{ width: '100%', height: 200 }}>
              <ResponsiveContainer>
                <BarChart data={teamRatings} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <XAxis type="number" domain={[0, 99]} hide />
                  <YAxis type="category" dataKey="name" stroke="#8b949e" width={100} tick={{fill: '#f8f9fa', fontSize: 12}} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="rating" radius={[0, 4, 4, 0]}>
                    {teamRatings.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 0 ? '#e74c3c' : '#2ecc71'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      <div className="player-header">
        <h2>Your Club Players</h2>
        <Link to="/player/new" className="btn btn-primary">
          + Scout Player
        </Link>
      </div>

      {loading ? (
        <LoadingSkeleton count={8} type="card" />
      ) : players.length === 0 ? (
        <div className="empty-state animate-fade-in">
          <h3>Squad is Empty</h3>
          <p style={{ color: 'var(--text-muted)' }}>Head to the transfer market and scout your first legend.</p>
          <Link to="/player/new" className="btn btn-primary" style={{ marginTop: '1rem' }}>Scout Now</Link>
        </div>
      ) : (
        <div className="grid">
          {players.map((player, idx) => (
            <div className="animate-fade-in" style={{ animationDelay: `${(idx % 10) * 0.1}s` }} key={player.id}>
              <FUTCard player={player} actions={true} onDelete={handleDelete} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PlayersPage;
