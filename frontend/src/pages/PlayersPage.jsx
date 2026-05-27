import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPlayers, deletePlayer } from '../api/client';
import { Trash2, Edit } from 'lucide-react';

const PlayersPage = () => {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlayers();
  }, []);

  const fetchPlayers = async () => {
    try {
      const { data } = await getPlayers();
      setPlayers(data);
    } catch (error) {
      console.error('Error fetching players:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this player?')) {
      try {
        await deletePlayer(id);
        fetchPlayers();
      } catch (error) {
        console.error('Error deleting player:', error);
      }
    }
  };

  if (loading) return <div>Loading players...</div>;

  return (
    <div>
      <div className="player-header">
        <h2>Your Squad</h2>
        <Link to="/player/new" className="btn btn-primary">
          + Add New Player
        </Link>
      </div>

      {players.length === 0 ? (
        <div className="card text-center" style={{ marginTop: '2rem' }}>
          <h3>No players found in your squad</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Scout and add your first player to start building your dream team!</p>
        </div>
      ) : (
        <div className="grid">
          {players.map((player, idx) => (
            <div className="card animate-fade-in" style={{ animationDelay: `${idx * 0.1}s` }} key={player.id}>
              <div className="player-header">
                <div>
                  <h3 className="gradient-text" style={{ fontSize: '1.5rem' }}>{player.name}</h3>
                  <div className="badge" style={{ marginTop: '0.5rem' }}>
                    {player.position}
                  </div>
                  {player.teamName && (
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
                      🛡️ {player.teamName}
                    </div>
                  )}
                </div>
                <div className="rating-badge">{player.rating}</div>
              </div>
              
              <div className="stats-grid">
                <div className="stat-item">
                  <span className="stat-label">PAC</span>
                  <span className="stat-value">{player.pace}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">SHO</span>
                  <span className="stat-value">{player.shooting}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">PAS</span>
                  <span className="stat-value">{player.passing}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">DRI</span>
                  <span className="stat-value">{player.dribbling}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">DEF</span>
                  <span className="stat-value">{player.defending}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">PHY</span>
                  <span className="stat-value">{player.physical}</span>
                </div>
              </div>

              <div className="action-buttons">
                <Link to={`/player/edit/${player.id}`} className="btn btn-ghost" style={{ flex: 1 }}>
                  <Edit size={16} /> Edit
                </Link>
                <button onClick={() => handleDelete(player.id)} className="btn btn-danger">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PlayersPage;
