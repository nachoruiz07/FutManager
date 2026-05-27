import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getTeams, deleteTeam } from '../api/client';
import { Trash2, Edit } from 'lucide-react';

const TeamsPage = () => {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTeams();
  }, []);

  const fetchTeams = async () => {
    try {
      const { data } = await getTeams();
      setTeams(data);
    } catch (error) {
      console.error('Error fetching teams:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Deleting a team may affect multiple players. Continue?')) {
      try {
        await deleteTeam(id);
        fetchTeams();
      } catch (error) {
        console.error('Error deleting team:', error);
      }
    }
  };

  if (loading) return <div>Loading teams...</div>;

  return (
    <div>
      <div className="player-header">
        <h2>Clubs Registry</h2>
        <Link to="/team/new" className="btn btn-primary">
          + Register Club
        </Link>
      </div>

      {teams.length === 0 ? (
        <div className="card text-center" style={{ marginTop: '2rem' }}>
          <h3>No clubs registered</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Create a club to assign your players to!</p>
        </div>
      ) : (
        <div className="grid">
          {teams.map((team, idx) => (
            <div className="card animate-fade-in" style={{ animationDelay: `${idx * 0.1}s` }} key={team.id}>
              <h3 className="gradient-text" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                {team.name}
              </h3>
              <div className="badge">{team.league}</div>
              
              <div className="action-buttons" style={{ marginTop: '2rem' }}>
                <Link to={`/team/edit/${team.id}`} className="btn btn-ghost" style={{ flex: 1 }}>
                  <Edit size={16} /> Edit
                </Link>
                <button onClick={() => handleDelete(team.id)} className="btn btn-danger">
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

export default TeamsPage;
