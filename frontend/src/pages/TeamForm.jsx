import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getTeam, createTeam, updateTeam } from '../api/client';

const TeamForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    league: ''
  });

  useEffect(() => {
    if (id) {
      fetchTeam();
    }
  }, [id]);

  const fetchTeam = async () => {
    try {
      const { data } = await getTeam(id);
      setFormData(data);
    } catch (error) {
      console.error('Error fetching team:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (id) {
        await updateTeam(id, formData);
      } else {
        await createTeam(formData);
      }
      navigate('/teams');
    } catch (error) {
      console.error('Error saving team:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card" style={{ maxWidth: '500px', margin: '0 auto' }}>
      <h2 style={{ marginBottom: '1.5rem' }}>
        {id ? '✏️ Modify Club' : '✨ Register New Club'}
      </h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Club Name</label>
          <input 
            type="text" 
            name="name" 
            className="form-control" 
            value={formData.name} 
            onChange={handleChange} 
            required 
            placeholder="e.g. Manchester City"
          />
        </div>
        
        <div className="form-group">
          <label className="form-label">League</label>
          <input 
            type="text" 
            name="league" 
            className="form-control" 
            value={formData.league} 
            onChange={handleChange} 
            required 
            placeholder="e.g. Premier League"
          />
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          <button type="button" onClick={() => navigate('/teams')} className="btn btn-ghost">Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={loading} style={{ flex: 1 }}>
            {loading ? 'Processing...' : (id ? 'Update Club' : 'Register Club')}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TeamForm;
