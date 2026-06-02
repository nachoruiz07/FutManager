import React, { useEffect, useState } from 'react';
import { getPlayers } from '../api/client';
import LoadingSkeleton from '../components/LoadingSkeleton';
import FUTCard from '../components/FUTCard';
import { useToast } from '../components/Toast';

const SquadPage = () => {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  useEffect(() => {
    fetchPlayers();
  }, []);

  const fetchPlayers = async () => {
    try {
      const { data } = await getPlayers();
      setPlayers(data);
    } catch (error) {
      showToast('Error loading squad players', 'error');
    } finally {
      setLoading(false);
    }
  };

  const spots = [
    { id: 1, role: 'LW', top: 15, left: 20 },
    { id: 2, role: 'ST', top: 10, left: 50 },
    { id: 3, role: 'RW', top: 15, left: 80 },
    { id: 4, role: 'CM', top: 38, left: 28 },
    { id: 5, role: 'CM', top: 40, left: 50 },
    { id: 6, role: 'CM', top: 38, left: 72 },
    { id: 7, role: 'LB', top: 68, left: 15 },
    { id: 8, role: 'CB', top: 72, left: 35 },
    { id: 9, role: 'CB', top: 72, left: 65 },
    { id: 10, role: 'RB', top: 68, left: 85 },
    { id: 11, role: 'GK', top: 90, left: 50 },
  ];

  const links = [
    [11, 8], [11, 9], [8, 7], [8, 4], [8, 9],
    [9, 10], [9, 6], [7, 4], [7, 1], [10, 6],
    [10, 3], [4, 5], [6, 5], [4, 1], [6, 3],
    [5, 2], [1, 2], [3, 2]
  ];

  const getMappedPlayers = () => {
    if (players.length === 0) return Array(11).fill(null);
    const placed = Array(11).fill(null);
    const available = [...players];

    const assign = (spotId, acceptable) => {
      const idx = spots.findIndex(s => s.id === spotId);
      if (placed[idx]) return;
      const playerIdx = available.findIndex(p => acceptable.includes(p.position));
      if (playerIdx !== -1) {
        placed[idx] = available[playerIdx];
        available.splice(playerIdx, 1);
      }
    };

    assign(11, ['GK']);
    assign(7, ['LB', 'LWB']); 
    assign(10, ['RB', 'RWB']); 
    assign(8, ['CB']); 
    assign(9, ['CB']); 
    assign(5, ['CDM', 'CM', 'CAM']); 
    assign(4, ['CM', 'CDM', 'CAM', 'LM']); 
    assign(6, ['CM', 'CDM', 'CAM', 'RM']); 
    assign(2, ['ST', 'CF']); 
    assign(1, ['LW', 'LM', 'LF', 'ST']); 
    assign(3, ['RW', 'RM', 'RF', 'ST']); 

    const fallbacks = [
      { i: 10, p: ['GK'] }, 
      { i: 7, p: ['LB', 'RB', 'CDM', 'CB'] }, 
      { i: 10, p: ['LB', 'RB', 'CDM', 'CB'] },
      { i: 8, p: ['CB', 'CDM', 'RB', 'LB'] },
      { i: 9, p: ['CB', 'CDM', 'LB', 'RB'] },
      { i: 5, p: ['LW', 'RW', 'ST', 'CF', 'LM', 'RM'] },
      { i: 4, p: ['LW', 'RW', 'ST', 'CF', 'LM', 'RM', 'CDM', 'CAM'] },
      { i: 6, p: ['LW', 'RW', 'ST', 'CF', 'LM', 'RM', 'CDM', 'CAM'] },
      { i: 2, p: ['LW', 'RW', 'CAM', 'CF', 'CM'] },
      { i: 1, p: ['ST', 'CM', 'CAM', 'LM'] },
      { i: 3, p: ['ST', 'CM', 'CAM', 'RM'] }
    ];

    fallbacks.forEach(fb => assign(fb.i, fb.p));

    for (let i = 0; i < 11; i++) {
      if (!placed[i] && available.length > 0) {
        placed[i] = available.shift();
      }
    }
    return placed;
  };

  const mappedPlayers = getMappedPlayers();
  if (loading) return <div style={{ padding: '2rem' }}><LoadingSkeleton count={1} type="card" /></div>;

  return (
    <div className="squad-page animate-fade-in">
      <div className="player-header" style={{ justifyContent: 'center' }}>
        <h2 className="title" style={{ margin: 0, fontSize: '2.5rem', textShadow: '0 0 15px var(--primary-gold)' }}>First XI (4-3-3)</h2>
      </div>
      
      {players.length === 0 ? (
        <div className="empty-state animate-fade-in" style={{ marginTop: '2rem' }}>
          <h3>Club has no players</h3>
          <p style={{ color: 'var(--text-muted)' }}>Sign players to form your starting XI.</p>
        </div>
      ) : (
        <div className="pitch-wrapper">
          <div className="pitch">
            <svg className="chemistry-lines" preserveAspectRatio="none">
              {links.map(([fromId, toId], idx) => {
                const fromSpot = spots.find(s => s.id === fromId);
                const toSpot = spots.find(s => s.id === toId);
                return (
                  <line 
                    key={idx}
                    x1={`${fromSpot.left}%`} y1={`${fromSpot.top}%`}
                    x2={`${toSpot.left}%`} y2={`${toSpot.top}%`}
                    className="chem-line"
                  />
                );
              })}
            </svg>

            <div className="pitch-line center-line"></div>
            <div className="pitch-circle center-circle"></div>
            <div className="pitch-box penalty-box-top"></div>
            <div className="pitch-box penalty-box-bottom"></div>
            <div className="pitch-arc center-spot"></div>

            {spots.map((spot, index) => {
              const player = mappedPlayers[index]; 
              return (
                <div key={spot.id} className="player-spot" style={{ top: `${spot.top}%`, left: `${spot.left}%` }}>
                  {player ? <FUTCard player={player} /> : <div className="empty-spot"><span>{spot.role}</span></div>}
                </div>
              );
            })}
          </div>
        </div>
      )}

      <style>{`
        .squad-page { padding-bottom: 4rem; }
        .pitch-wrapper {
          width: 100%; max-width: 1000px; margin: 2rem auto 0; padding: 15px;
          border-radius: 20px; background: rgba(0,0,0,0.6);
          box-shadow: 0 30px 60px rgba(0,0,0,0.9), 0 0 50px rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.1);
        }
        .pitch {
          position: relative; width: 100%; padding-bottom: 140%;
          background: radial-gradient(ellipse at center, rgba(255,255,255,0.1) 0%, rgba(0,0,0,0.4) 100%), repeating-linear-gradient(0deg, #1A3622, #1A3622 40px, #162E1D 40px, #162E1D 80px);
          border: 3px solid rgba(255,255,255,0.7);
          border-radius: 6px; overflow: hidden;
          box-shadow: inset 0 0 100px rgba(0,0,0,0.8);
        }
        
        .chemistry-lines { position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 1; pointer-events: none; }
        .chem-line { stroke: rgba(46, 204, 113, 0.4); stroke-width: 5px; stroke-dasharray: 10 5; animation: flow 20s linear infinite; }
        @keyframes flow { to { stroke-dashoffset: -1000; } }

        .pitch-line, .pitch-circle, .pitch-box { position: absolute; border: 2.5px solid rgba(255, 255, 255, 0.5); z-index: 0; }
        .center-line { top: 50%; left: 0; width: 100%; height: 0; }
        .center-circle { top: 50%; left: 50%; width: 160px; height: 160px; border-radius: 50%; transform: translate(-50%, -50%); }
        .center-spot { position: absolute; top: 50%; left: 50%; width: 12px; height: 12px; background: rgba(255, 255, 255, 0.7); border-radius: 50%; transform: translate(-50%, -50%); z-index: 0; }
        .penalty-box-top { top: 0; left: 20%; width: 60%; height: 16%; border-top: none; }
        .penalty-box-bottom { bottom: 0; left: 20%; width: 60%; height: 16%; border-bottom: none; }

        .player-spot { position: absolute; transform: translate(-50%, -50%) scale(0.65); z-index: 5; transition: all 0.3s ease; }
        .player-spot:hover { z-index: 25; transform: translate(-50%, -50%) scale(0.75); }
        
        .empty-spot { width: 160px; height: 230px; border: 2px dashed rgba(255,255,255,0.2); border-radius: 12px; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,0.5); backdrop-filter: blur(5px); color: rgba(255,255,255,0.5); font-family: 'Rajdhani', sans-serif; font-weight: 800; font-size: 2.5rem; text-shadow: 0 0 10px rgba(0,0,0,0.8); }

        @media (max-width: 900px) { .player-spot { transform: translate(-50%, -50%) scale(0.5); } .player-spot:hover { transform: translate(-50%, -50%) scale(0.6); } }
        @media (max-width: 600px) { .player-spot { transform: translate(-50%, -50%) scale(0.35); } .player-spot:hover { transform: translate(-50%, -50%) scale(0.45); } }
      `}</style>
    </div>
  );
};

export default SquadPage;
