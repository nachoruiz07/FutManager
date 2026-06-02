import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getTeam, createTeam, updateTeam } from '../api/client';
import { useToast } from '../components/Toast';

const TeamForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();
  
  const [formData, setFormData] = useState({
    name: '',
    league: ''
  });

  useEffect(() => {
    if (id) fetchTeam();
  }, [id]);

  const fetchTeam = async () => {
    try {
      const { data } = await getTeam(id);
      setFormData(data);
    } catch (error) {
      showToast('Error fetching club details', 'error');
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
    if (!formData.name || !formData.league) {
        showToast('Please fill all fields', 'error');
        return;
    }
    setLoading(true);
    try {
      if (id) {
        await updateTeam(id, formData);
        showToast('Club details updated', 'success');
      } else {
        await createTeam(formData);
        showToast('New club officially registered', 'success');
      }
      navigate('/teams');
    } catch (error) {
      showToast('Error saving club', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass animate-fade-in" style={{ maxWidth: '550px', margin: '0 auto', padding: '2.5rem', borderRadius: 'var(--radius-lg)' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <img 
            src={`https://ui-avatars.com/api/?name=${formData.name?.charAt(0) || 'C'}&background=0f1015&color=E8C15A&size=80&rounded=true&bold=true`}
            alt="Club Preview"
            style={{ border: '2px solid var(--primary-gold)', boxShadow: '0 0 15px rgba(232, 193, 90, 0.3)', borderRadius: '50%' }}
        />
        <h2 style={{ marginTop: '1rem', fontSize: '2rem' }} className="gradient-text">
          {id ? 'Modify Club Identity' : 'Establish New Club'}
        </h2>
      </div>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Official Club Name</label>
          <input type="text" name="name" className="form-control" value={formData.name} onChange={handleChange} required placeholder="e.g. Manchester City" />
        </div>
        
        <div className="form-group">
          <label className="form-label">League / Division</label>
          <input type="text" name="league" className="form-control" value={formData.league} onChange={handleChange} required placeholder="e.g. Premier League" />
        </div>

        <div style={{ display: 'flex', gap: '1.5rem', marginTop: '3rem' }}>
          <button type="button" onClick={() => navigate('/teams')} className="btn btn-ghost" style={{ flex: 1 }}>Discard</button>
          <button type="submit" className="btn btn-primary" disabled={loading} style={{ flex: 2 }}>
            {loading ? 'Processing Document...' : (id ? 'Confirm Updates' : 'Register Club')}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TeamForm;
