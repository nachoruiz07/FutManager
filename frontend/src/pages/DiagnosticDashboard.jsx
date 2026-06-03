import React, { useState, useEffect } from 'react';
import api from '../api/client';
import { Activity, Database, Server, CheckCircle, XCircle, Clock, Loader2 } from 'lucide-react';
import '../index.css';

const DiagnosticDashboard = () => {
  const [health, setHealth] = useState({ backend: null, database: null, api: null });
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const fetchDiagnostics = async () => {
      setChecking(true);
      try {
        const [healthRes, testsRes] = await Promise.all([
          api.get('/health'),
          api.get('/diagnostic/tests').catch(() => ({ data: [] }))
        ]);
        setHealth(healthRes.data);
        setTests(testsRes.data);
      } catch (error) {
        console.error("Error fetching diagnostics", error);
        setHealth({ backend: false, database: false, api: false });
      } finally {
        setLoading(false);
        setChecking(false);
      }
    };
    
    fetchDiagnostics();
    const interval = setInterval(fetchDiagnostics, 30000);
    return () => clearInterval(interval);
  }, []);

  const StatusCard = ({ title, isOnline, icon: Icon }) => {
    let statusText = 'OFFLINE';
    let color = '#e74c3c';
    let cssClass = 'border-red';
    
    if (checking) {
      statusText = 'CHECKING';
      color = '#f39c12';
      cssClass = 'border-yellow';
    } else if (isOnline) {
      statusText = 'ONLINE';
      color = '#2ecc71';
      cssClass = 'border-green';
    }

    return (
      <div className={`stat-card animate-fade-in ${cssClass}`} style={{ borderLeft: `4px solid ${color}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {checking ? <Loader2 size={24} color={color} className="animate-spin" /> : <Icon size={24} color={color} />}
          <div>
            <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--text-color)' }}>{title}</h3>
            <p style={{ margin: '5px 0 0', fontWeight: 'bold', color: color }}>{statusText}</p>
          </div>
        </div>
      </div>
    );
  };

  if (loading) {
    return <div className="page-container"><div className="skeleton" style={{ height: '200px', width: '100%', borderRadius: '15px' }}></div></div>;
  }

  return (
    <div className="page-container animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Activity color="#6366f1" /> Tests & Diagnóstico
        </h2>
      </div>

      <h3 style={{ marginBottom: '15px', color: 'var(--text-color)' }}>Estado del Sistema</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '40px' }}>
        <StatusCard title="Frontend" isOnline={true} icon={LayoutGridIcon} />
        <StatusCard title="Backend" isOnline={health.backend} icon={Server} />
        <StatusCard title="Base de Datos" isOnline={health.database} icon={Database} />
        <StatusCard title="API" isOnline={health.api} icon={Activity} />
        <StatusCard title="Docker" isOnline={true} icon={Server} />
      </div>

      <h3 style={{ marginBottom: '15px', color: 'var(--text-color)' }}>Resultados de Tests</h3>
      <div style={{ display: 'grid', gap: '15px' }}>
        {tests.map((test, index) => (
          <div key={index} className="card animate-fade-in" style={{ padding: '15px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', animationDelay: `${index * 0.1}s` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              {test.status === 'SUCCESS' ? <CheckCircle color="#2ecc71" size={24} /> : <XCircle color="#e74c3c" size={24} />}
              <div>
                <h4 style={{ margin: 0, fontSize: '1rem' }}>{test.name}</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.85rem', color: '#666', marginTop: '5px' }}>
                  <Clock size={14} /> {test.duration} ms
                </div>
              </div>
            </div>
            <div style={{ fontWeight: 'bold', color: test.status === 'SUCCESS' ? '#2ecc71' : '#e74c3c' }}>
              {test.result}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Pequeño workaround icono para evitar otro import
const LayoutGridIcon = Activity;

export default DiagnosticDashboard;
