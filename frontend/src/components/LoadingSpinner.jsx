import React from 'react';

const LoadingSpinner = () => {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', margin: '4rem 0' }}>
      <div 
        style={{
          width: '50px',
          height: '50px',
          border: '4px solid rgba(232, 193, 90, 0.2)',
          borderTopColor: 'var(--primary-gold)',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite'
        }}
      />
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default LoadingSpinner;
