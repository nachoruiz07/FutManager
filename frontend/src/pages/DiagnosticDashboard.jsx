import React, { useState, useEffect } from 'react';
import api from '../api/client';
import { Activity, Database, Server, CheckCircle, XCircle, Clock, Shield, Users, Layers, Zap } from 'lucide-react';
import '../index.css';

const DiagnosticDashboard = () => {
  const [health, setHealth] = useState({ backend: null, database: null, api: null });
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDiagnostics();
    const interval = setInterval(fetchDiagnostics, 60000);
    return () => clearInterval(interval);
  }, []);

  const fetchDiagnostics = async () => {
    try {
      const [healthRes, testsRes] = await Promise.all([
        api.get('/health'),
        api.get('/diagnostic/tests').catch(() => ({ data: [] }))
      ]);
      setHealth(healthRes.data);
      setTests(testsRes.data);
    } catch (error) {
      console.error("Error fetching diagnostics", error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { id: 'Player', name: 'Players Tests', icon: Users, color: '#3498db' },
    { id: 'Team', name: 'Teams Tests', icon: Shield, color: '#e74c3c' },
    { id: 'FutCard', name: 'FUT Cards Tests', icon: Layers, color: '#f1c40f' }
  ];

  if (loading) {
    return (
      <div className="page-container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          {[1, 2, 3].map(i => <div key={i} className="skeleton" style={{ height: '300px', borderRadius: '15px' }}></div>)}
        </div>
      </div>
    );
  }

  return (
    <div className="page-container animate-fade-in">
      <header style={{ marginBottom: '30px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: 0, fontSize: '2rem' }}>
            <Activity color="var(--primary-gold)" size={32} /> Panel de Tests & Calidad
          </h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '5px' }}>Resultados reales de la suite de pruebas unitarias JUnit</p>
        </div>
        <div style={{ display: 'flex', gap: '15px' }}>
          <div className="mini-stat" style={{ background: 'rgba(46, 204, 113, 0.1)', border: '1px solid rgba(46, 204, 113, 0.2)', padding: '8px 15px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
             <CheckCircle size={16} color="#2ecc71" />
             <span style={{ fontWeight: 'bold', color: '#2ecc71' }}>{tests.filter(t => t.status === 'PASS').length} Passed</span>
          </div>
          <div className="mini-stat" style={{ background: 'rgba(231, 76, 60, 0.1)', border: '1px solid rgba(231, 76, 60, 0.2)', padding: '8px 15px', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
             <XCircle size={16} color="#e74c3c" />
             <span style={{ fontWeight: 'bold', color: '#e74c3c' }}>{tests.filter(t => t.status === 'FAIL').length} Failed</span>
          </div>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '25px' }}>
        {categories.map((cat) => {
          const catTests = tests.filter(t => t.entity === cat.id);
          return (
            <div key={cat.id} className="card animate-fade-in" style={{ padding: '0', overflow: 'hidden', borderTop: `4px solid ${cat.color}` }}>
              <div style={{ padding: '20px', borderBottom: '1px solid rgba(255,255,255,0.05)', backgroundColor: 'rgba(255,255,255,0.02)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <cat.icon size={22} color={cat.color} />
                  <h3 style={{ margin: 0 }}>{cat.name}</h3>
                </div>
                <span style={{ fontSize: '0.8rem', background: 'rgba(255,255,255,0.1)', padding: '2px 8px', borderRadius: '10px' }}>
                  {catTests.length} tests
                </span>
              </div>
              
              <div style={{ padding: '15px' }}>
                {catTests.length === 0 ? (
                  <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '20px' }}>No tests available</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {catTests.map((test, idx) => (
                      <div key={idx} style={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center', 
                        padding: '12px', 
                        borderRadius: '10px', 
                        background: 'rgba(255,255,255,0.03)',
                        transition: 'transform 0.2s'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          {test.status === 'PASS' ? <CheckCircle color="#2ecc71" size={18} /> : <XCircle color="#e74c3c" size={18} />}
                          <div>
                            <div style={{ fontSize: '0.9rem', fontWeight: '600' }}>{test.name}</div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{test.description}</div>
                          </div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                          <span style={{ 
                            fontSize: '0.7rem', 
                            fontWeight: 'bold', 
                            color: test.status === 'PASS' ? '#2ecc71' : '#e74c3c',
                            background: test.status === 'PASS' ? 'rgba(46, 204, 113, 0.1)' : 'rgba(231, 76, 60, 0.1)',
                            padding: '2px 6px',
                            borderRadius: '4px'
                          }}>{test.status}</span>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                            <Clock size={10} /> {test.durationMs}ms
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <section style={{ marginTop: '40px' }}>
        <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Zap size={20} color="var(--primary-gold)" /> Resumen de Infraestructura
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '20px' }}>
          <StatMini icon={Server} label="Servidor Spring" active={health.backend} />
          <StatMini icon={Database} label="MySQL DB" active={health.database} />
          <StatMini icon={Activity} label="REST API" active={health.api} />
          <StatMini icon={Layers} label="Docker Stack" active={true} />
        </div>
      </section>
    </div>
  );
};

const StatMini = ({ icon: Icon, label, active }) => (
  <div className="dash-card" style={{ padding: '15px', display: 'flex', alignItems: 'center', gap: '12px', border: active ? '1px solid rgba(46, 204, 113, 0.2)' : '1px solid rgba(231, 76, 60, 0.2)' }}>
    <Icon size={20} color={active ? '#2ecc71' : '#e74c3c'} />
    <div>
      <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>{label}</div>
      <div style={{ fontSize: '13px', fontWeight: 'bold', color: active ? '#2ecc71' : '#e74c3c' }}>{active ? 'ONLINE' : 'OFFLINE'}</div>
    </div>
  </div>
);

export default DiagnosticDashboard;
