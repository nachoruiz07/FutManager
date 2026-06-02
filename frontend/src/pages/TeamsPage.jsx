import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getTeams, deleteTeam } from '../api/client';
import { Trash2, Edit } from 'lucide-react';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { useToast } from '../components/Toast';

const TeamsPage = () => {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    fetchTeams();
  }, []);

  const fetchTeams = async () => {
    try {
      const { data } = await getTeams();
      setTeams(data);
    } catch (error) {
      console.error('Error fetching teams:', error);
      showToast('Error loading clubs data', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Deleting a team may affect multiple players. Continue?')) {
      try {
        await deleteTeam(id);
        showToast('Club successfully deleted', 'success');
        fetchTeams();
      } catch (error) {
        showToast('Failed to delete club', 'error');
        console.error('Error deleting team:', error);
      }
    }
  };

  return (
    <div>
      <div className="player-header">
        <h2>Clubs Registry</h2>
        <Link to="/team/new" className="btn btn-primary">
          + Register Club
        </Link>
      </div>

      {loading ? (
        <LoadingSkeleton count={4} type="card" />
      ) : teams.length === 0 ? (
        <div className="empty-state animate-fade-in">
          <h3>No Clubs Found</h3>
          <p style={{ color: 'var(--text-muted)' }}>Create a club prefix to assign your players.</p>
          <Link to="/team/new" className="btn btn-primary" style={{ marginTop: '1rem' }}>Create Club</Link>
        </div>
      ) : (
        <div className="grid">
          {teams.map((team, idx) => (
            <div className="card animate-fade-in" style={{ animationDelay: `${(idx % 10) * 0.1}s`, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }} key={team.id}>
              <img 
                src={`https://ui-avatars.com/api/?name=${team.name?.charAt(0) || 'C'}&background=0f1015&color=E8C15A&size=140&rounded=true&bold=true`}
                alt="Club Crest"
                style={{ marginBottom: '1.2rem', border: '3px solid var(--primary-gold)', boxShadow: '0 0 25px rgba(232, 193, 90, 0.6)', borderRadius: '50%' }}
              />
              <h3 className="gradient-text" style={{ fontSize: '2rem', marginBottom: '0.5rem', fontWeight: 800 }}>
                {team.name}
              </h3>
              <div className="badge">{team.league}</div>
              
              <div className="card-inline-actions" style={{ position: 'static', opacity: 1, transform: 'none', marginTop: '1.5rem', background: 'transparent' }}>
                <Link to={`/team/edit/${team.id}`} className="btn-icon text-gold">
                  <Edit size={20} />
                </Link>
                <button onClick={() => handleDelete(team.id)} className="btn-icon text-danger">
                  <Trash2 size={20} />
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
