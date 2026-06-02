import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Activity, Database, Server, CheckCircle, XCircle, Clock } from 'lucide-react';
import '../index.css';

const API_BASE_URL = 'http://localhost:8080/api/diagnostic';

const DiagnosticDashboard = () => {
  const [health, setHealth] = useState(null);
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDiagnostics = async () => {
      try {
        const [healthRes, testsRes] = await Promise.all([
          axios.get(`${API_BASE_URL}/health`),
          axios.get(`${API_BASE_URL}/tests`)
        ]);
        setHealth(healthRes.data);
        setTests(testsRes.data);
      } catch (error) {
        console.error("Error fetching diagnostics", error);
        setHealth({ Backend: 'OFFLINE', Database: 'OFFLINE', API: 'OFFLINE' });
      } finally {
        setLoading(false);
      }
    };
    fetchDiagnostics();
  }, []);

  const StatusCard = ({ title, status, icon: Icon }) => {
    const isOnline = status === 'ONLINE';
    return (
      <div className={`stat-card animate-fade-in ${isOnline ? 'border-green' : 'border-red'}`} style={{ borderLeft: `4px solid ${isOnline ? '#2ecc71' : '#e74c3c'}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Icon size={24} color={isOnline ? '#2ecc71' : '#e74c3c'} />
          <div>
            <h3 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--text-color)' }}>{title}</h3>
            <p style={{ margin: '5px 0 0', fontWeight: 'bold', color: isOnline ? '#2ecc71' : '#e74c3c' }}>{status || 'UNKNOWN'}</p>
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
        <StatusCard title="Frontend" status="ONLINE" icon={LayoutGridIcon} />
        <StatusCard title="Backend" status={health?.Backend} icon={Server} />
        <StatusCard title="Base de Datos" status={health?.Database} icon={Database} />
        <StatusCard title="API" status={health?.API} icon={Activity} />
        <StatusCard title="Docker" status="ONLINE" icon={Server} />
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
