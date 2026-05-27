import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getPlayer, createPlayer, updatePlayer, getTeams } from '../api/client';

const PlayerForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [teams, setTeams] = useState([]);
  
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
    if (id) {
      fetchPlayer();
    }
  }, [id]);

  const fetchTeams = async () => {
    try {
      const { data } = await getTeams();
      setTeams(data);
    } catch (error) {
      console.error('Error fetching teams:', error);
    }
  };

  const fetchPlayer = async () => {
    try {
      const { data } = await getPlayer(id);
      setFormData(data);
    } catch (error) {
      console.error('Error fetching player:', error);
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
    setLoading(true);
    try {
      if (id) {
        await updatePlayer(id, formData);
      } else {
        await createPlayer(formData);
      }
      navigate('/');
    } catch (error) {
      console.error('Error saving player:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h2 style={{ marginBottom: '1.5rem' }}>
        {id ? '✏️ Edit Player' : '✨ Scout New Player'}
      </h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Player Name</label>
          <input 
            type="text" 
            name="name" 
            className="form-control" 
            value={formData.name} 
            onChange={handleChange} 
            required 
            placeholder="e.g. Lionel Messi"
          />
        </div>
        
        <div style={{ display: 'flex', gap: '1rem' }}>
          <div className="form-group" style={{ flex: 1 }}>
            <label className="form-label">Position</label>
            <select 
              name="position" 
              className="form-control" 
              value={formData.position} 
              onChange={handleChange}
            >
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
          
          <div className="form-group" style={{ flex: 1 }}>
            <label className="form-label">Team Club</label>
            <select 
              name="teamId" 
              className="form-control" 
              value={formData.teamId || ''} 
              onChange={handleChange}
            >
              <option value="">Free Agent</option>
              {teams.map(t => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Overall Rating ({formData.rating})</label>
          <input 
            type="range" 
            name="rating" 
            min="40" max="99" 
            value={formData.rating} 
            onChange={handleChange}
            style={{ width: '100%' }}
          />
        </div>

        <h3 style={{ marginTop: '2rem', marginBottom: '1rem', color: 'var(--primary)' }}>Attributes</h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          {['pace', 'shooting', 'passing', 'dribbling', 'defending', 'physical'].map(attr => (
            <div className="form-group" key={attr}>
              <label className="form-label">{attr.toUpperCase()} ({formData[attr]})</label>
              <input 
                type="range" 
                name={attr} 
                min="1" max="99" 
                value={formData[attr]} 
                onChange={handleChange}
                style={{ width: '100%' }}
              />
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          <button type="button" onClick={() => navigate('/')} className="btn btn-ghost">Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={loading} style={{ flex: 1 }}>
            {loading ? 'Processing...' : (id ? 'Update Player' : 'Sign Player')}
          </button>
        </div>
      </form>
    </div>
  );
};

export default PlayerForm;
