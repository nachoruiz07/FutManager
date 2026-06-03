import React from 'react';
import { Edit, Trash2, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const FUTCard = ({ player, actions = false, onDelete }) => {
  const rating = player.rating || 0;
  
  let rarityClass = "ea-gold";
  if (rating < 70) rarityClass = "ea-bronze";
  else if (rating < 75) rarityClass = "ea-silver";
  else if (rating >= 85) rarityClass = "ea-rare-gold";

  // Pseudo-random mapping to realistic flags
  const pseudoRank = player.id ? (player.id % 7) : (player.name?.length % 7) || 1;
  const popularCountries = ['es', 'gb-eng', 'ar', 'br', 'fr', 'de', 'it'];
  const flagCode = player.country || popularCountries[pseudoRank];
  
  // High res dynamic player images & crests
  const hasRealImage = !!player.imageUrl;
  const teamInitial = player.teamName ? player.teamName.charAt(0) : 'F';
  const crestUrl = `https://ui-avatars.com/api/?name=${teamInitial}&background=transparent&color=fff&size=100&bold=true`;

  return (
    <div className="ea-card-wrapper">
      <div className="ea-card-container">
        <div className={`ea-card ${rarityClass}`}>
          <div className="ea-card-overlay"></div>
          <div className="ea-shine"></div>
           
           <div className="ea-content">
              <div className="ea-top">
                <div className="ea-meta">
                  <div className="ea-rating">{player.rating || 85}</div>
                  <div className="ea-position">{player.position || 'ST'}</div>
                  <div className="ea-flag"><img src={`https://flagcdn.com/w40/${flagCode}.png`} alt="flag" /></div>
                  <div className="ea-crest"><img src={crestUrl} alt="crest" /></div>
                </div>
                <div className="ea-image-box">
                  {hasRealImage ? (
                    <img 
                      src={player.imageUrl} 
                      alt={player.name} 
                      className="ea-player-img" 
                      style={{ 
                        width: '100%', 
                        height: '100%', 
                        objectFit: 'cover', 
                        objectPosition: 'top center' 
                      }} 
                    />
                  ) : (
                    <div style={{ 
                      position: 'absolute', 
                      bottom: '0', 
                      left: '0', 
                      width: '100%', 
                      height: '100%', 
                      display: 'flex', 
                      justifyContent: 'center', 
                      alignItems: 'flex-end', 
                      background: 'linear-gradient(to top, rgba(0,0,0,0.2), transparent)'
                    }}>
                      <User 
                        size={120} 
                        color="#cbd5e1" 
                        strokeWidth={1} 
                        style={{ filter: 'drop-shadow(0 5px 15px rgba(0,0,0,0.5))' }} 
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="ea-bottom">
                 <div className="ea-name">{player.name}</div>
                 <div className="ea-stats">
                    <div className="ea-stats-col">
                       <div className="ea-stat"><span>{player.pace || 80}</span> PAC</div>
                       <div className="ea-stat"><span>{player.shooting || 80}</span> SHO</div>
                       <div className="ea-stat"><span>{player.passing || 80}</span> PAS</div>
                    </div>
                    <div className="ea-divider"></div>
                    <div className="ea-stats-col">
                       <div className="ea-stat"><span>{player.dribbling || 80}</span> DRI</div>
                       <div className="ea-stat"><span>{player.defending || 80}</span> DEF</div>
                       <div className="ea-stat"><span>{player.physical || 80}</span> PHY</div>
                    </div>
                 </div>
              </div>
           </div>

        </div>
      </div>
      
      {actions && (
        <div className="card-inline-actions mt-2" style={{ zIndex: 100 }}>
           <Link to={`/player/edit/${player.id}`} className="btn-icon text-gold" style={{ background: 'rgba(0,0,0,0.6)', padding: '5px', borderRadius: '50%'}}>
             <Edit size={18} />
           </Link>
           <button onClick={() => onDelete(player.id)} className="btn-icon text-danger" style={{ background: 'rgba(0,0,0,0.6)', padding: '5px', borderRadius: '50%'}}>
             <Trash2 size={18} />
           </button>
        </div>
      )}
    </div>
  );
};

export default FUTCard;
