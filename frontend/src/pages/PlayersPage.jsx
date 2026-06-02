import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPlayers, deletePlayer, getTeams } from '../api/client';
import FUTCard from '../components/FUTCard';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { useToast } from '../components/Toast';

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

  return (
    <div>
      <div className="dashboard-grid animate-fade-in">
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
