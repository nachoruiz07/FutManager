import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getPlayer, createPlayer, updatePlayer, getTeams } from '../api/client';
import { useToast } from '../components/Toast';
import FUTCard from '../components/FUTCard';

const PlayerForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [teams, setTeams] = useState([]);
  const { showToast } = useToast();
  
  const [formData, setFormData] = useState({
    name: '',
    position: 'ST',
    rating: 80,
    pace: 80,
    shooting: 80,
    passing: 80,
    dribbling: 80,
    defending: 80,
    physical: 80,
    teamId: ''
  });

  useEffect(() => {
    fetchTeams();
    if (id) fetchPlayer();
  }, [id]);

  const fetchTeams = async () => {
    try {
      const { data } = await getTeams();
      setTeams(data);
    } catch {
      showToast('Error loading clubs for form', 'error');
    }
  };

  const fetchPlayer = async () => {
    try {
      const { data } = await getPlayer(id);
      setFormData(data);
    } catch {
      showToast('Error loading player data', 'error');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: ['name', 'position', 'teamId'].includes(name) ? value : parseInt(value) || 0
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.name.trim() === '') {
       showToast('Player name is required', 'error');
       return;
    }
    setLoading(true);
    try {
      if (id) {
        await updatePlayer(id, formData);
        showToast('Player updated successfully', 'success');
      } else {
        await createPlayer(formData);
        showToast('New player scouted successfully', 'success');
      }
      navigate('/');
    } catch (error) {
      showToast('Error saving player data', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap', alignItems: 'flex-start', maxWidth: '1100px', margin: '0 auto' }}>
      
      <div style={{ flex: '1', minWidth: '300px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-muted)' }}>Live Preview</h3>
        <div style={{ transform: 'scale(1.2)', transformOrigin: 'top center', pointerEvents: 'none', marginBottom: '80px' }}>
          <FUTCard player={formData} />
        </div>
      </div>

      <div className="glass" style={{ flex: '2', minWidth: '400px', padding: '2.5rem', borderRadius: 'var(--radius-lg)' }}>
        <h2 style={{ marginBottom: '2rem', textAlign: 'center', fontSize: '2rem' }} className="gradient-text">
          {id ? '✏️ Edit Player Profile' : '✨ Scout New Player'}
        </h2>
        
        <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Player Name</label>
          <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} required placeholder="e.g. Lionel Messi" />
        </div>
        
        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
          <div className="form-group" style={{ flex: 1, minWidth: '150px' }}>
            <label className="form-label">Position</label>
            <select name="position" className="form-control" value={formData.position} onChange={handleChange}>
              <option value="GK">GK</option>
              <option value="CB">CB</option>
              <option value="LB">LB</option>
              <option value="RB">RB</option>
              <option value="CDM">CDM</option>
              <option value="CM">CM</option>
              <option value="CAM">CAM</option>
              <option value="LW">LW</option>
              <option value="RW">RW</option>
              <option value="ST">ST</option>
            </select>
          </div>
          
          <div className="form-group" style={{ flex: 1, minWidth: '150px' }}>
            <label className="form-label">Club Affiliation</label>
            <select name="teamId" className="form-control" value={formData.teamId || ''} onChange={handleChange}>
              <option value="">Free Agent</option>
              {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </div>
        </div>

        <div className="form-group" style={{ background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: 'var(--radius)', border: '1px solid rgba(255,255,255,0.05)' }}>
          <label className="form-label" style={{ fontSize: '1.3rem', color: 'var(--primary-gold)' }}>Overall Rating ({formData.rating})</label>
          <input type="range" name="rating" min="40" max="99" value={formData.rating} onChange={handleChange} />
        </div>

        <h3 style={{ marginTop: '2.5rem', marginBottom: '1.5rem', color: 'var(--text-muted)', fontSize: '1.2rem', textAlign: 'center' }}>Player Attributes</h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1.5rem' }}>
          {['pace', 'shooting', 'passing', 'dribbling', 'defending', 'physical'].map(attr => (
            <div className="form-group" key={attr}>
              <label className="form-label">{attr.toUpperCase()} ({formData[attr]})</label>
              <input type="range" name={attr} min="1" max="99" value={formData[attr]} onChange={handleChange} />
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '1.5rem', marginTop: '3rem' }}>
          <button type="button" onClick={() => navigate('/')} className="btn btn-ghost" style={{ flex: 1 }}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={loading} style={{ flex: 2 }}>
            {loading ? 'Processing Transfer...' : (id ? 'Confirm Updates' : 'Sign Player')}
          </button>
        </div>
        </form>
      </div>
    </div>
  );
};

export default PlayerForm;
