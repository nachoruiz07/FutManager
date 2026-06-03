import React, { useEffect, useState } from 'react';
import { getPlayers, getTeams } from '../api/client';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { Trophy, Users, Shield, TrendingUp, Star, Activity } from 'lucide-react';
import LoadingSkeleton from '../components/LoadingSkeleton';

const DashboardPage = () => {
    const [players, setPlayers] = useState([]);
    const [teams, setTeams] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [p, t] = await Promise.all([getPlayers(), getTeams()]);
                setPlayers(p.data);
                setTeams(t.data);
            } catch (error) {
                console.error("Error loading dashboard data", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return <div className="page-container"><LoadingSkeleton count={3} type="card" /></div>;

    const totalPlayers = players.length;
    const totalTeams = teams.length;
    const avgRating = totalPlayers > 0 ? Math.round(players.reduce((acc, p) => acc + p.rating, 0) / totalPlayers) : 0;
    
    const topPlayers = [...players].sort((a, b) => b.rating - a.rating).slice(0, 5);
    
    const teamStats = teams.map(t => {
        const tPlayers = players.filter(p => p.teamId === t.id || p.teamName === t.name);
        const avg = tPlayers.length > 0 ? tPlayers.reduce((sum, p) => sum + p.rating, 0) / tPlayers.length : 0;
        return { name: t.name, rating: Math.round(avg), count: tPlayers.length };
    }).sort((a, b) => b.rating - a.rating);

    const positionData = ['GK', 'DEF', 'MID', 'FWD'].map(pos => {
        const count = players.filter(p => {
            if (pos === 'GK') return p.position === 'GK';
            if (pos === 'DEF') return ['CB', 'LB', 'RB', 'LWB', 'RWB'].includes(p.position);
            if (pos === 'MID') return ['CM', 'CDM', 'CAM', 'LM', 'RM'].includes(p.position);
            if (pos === 'FWD') return ['ST', 'CF', 'LW', 'RW', 'LF', 'RF'].includes(p.position);
            return false;
        }).length;
        return { name: pos, value: count };
    }).filter(d => d.value > 0);

    const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

    return (
        <div className="page-container animate-fade-in">
            <header style={{ marginBottom: '30px' }}>
                <h2 style={{ display: 'flex', alignItems: 'center', gap: '12px', margin: 0 }}>
                    <Activity color="var(--primary-gold)" size={28} /> Club Overview
                </h2>
                <p style={{ color: 'var(--text-muted)' }}>Estadísticas globales de tu club y rendimiento de plantilla</p>
            </header>

            <div className="dashboard-grid" style={{ marginBottom: '30px' }}>
                <StatCard icon={Users} label="Total Players" value={totalPlayers} color="#3498db" />
                <StatCard icon={Shield} label="Clubs" value={totalTeams} color="#e74c3c" />
                <StatCard icon={Star} label="Avg Rating" value={avgRating} color="#f1c40f" />
                <StatCard icon={TrendingUp} label="Squad Potential" value={Math.max(avgRating + 5, 99)} valueSuffix="+" color="#2ecc71" />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '25px', marginBottom: '30px' }}>
                <div className="card" style={{ padding: '20px' }}>
                    <h3 style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Trophy size={20} color="var(--primary-gold)" /> Top Performers
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {topPlayers.map((p, i) => (
                            <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <span style={{ fontWeight: 'bold', color: i === 0 ? 'var(--primary-gold)' : 'var(--text-muted)', width: '20px' }}>{i + 1}</span>
                                    <div>
                                        <div style={{ fontWeight: '600' }}>{p.name}</div>
                                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{p.position} • {p.teamName}</div>
                                    </div>
                                </div>
                                <div style={{ fontWeight: 'bold', fontSize: '1.2rem', color: p.rating >= 85 ? 'var(--primary-gold)' : 'inherit' }}>{p.rating}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="card" style={{ padding: '20px' }}>
                    <h3 style={{ marginBottom: '20px' }}>Distribución por Posición</h3>
                    <div style={{ width: '100%', height: '220px' }}>
                        <ResponsiveContainer>
                            <PieChart>
                                <Pie
                                    data={positionData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {positionData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip 
                                    contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                        <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginTop: '10px' }}>
                            {positionData.map((d, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.8rem' }}>
                                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: COLORS[i % COLORS.length] }}></div>
                                    <span>{d.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="card" style={{ padding: '20px' }}>
                <h3 style={{ marginBottom: '20px' }}>Calidad Media por Club</h3>
                <div style={{ width: '100%', height: '250px' }}>
                    <ResponsiveContainer>
                        <BarChart data={teamStats}>
                            <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis hide domain={[0, 100]} />
                            <Tooltip 
                                cursor={{fill: 'rgba(255,255,255,0.05)'}}
                                contentStyle={{ background: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                            />
                            <Bar dataKey="rating" radius={[5, 5, 0, 0]} barSize={40}>
                                {teamStats.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={index === 0 ? 'var(--primary-gold)' : '#334155'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ icon: Icon, label, value, color, valueSuffix = "" }) => (
    <div className="dash-card animate-fade-in" style={{ borderLeft: `4px solid ${color}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
                <div className="label" style={{ marginBottom: '5px' }}>{label}</div>
                <div className="value" style={{ fontSize: '2rem' }}>{value}{valueSuffix}</div>
            </div>
            <div style={{ padding: '10px', background: `${color}15`, borderRadius: '12px' }}>
                <Icon size={24} color={color} />
            </div>
        </div>
    </div>
);

export default DashboardPage;
