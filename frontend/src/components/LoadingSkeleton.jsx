import React from 'react';

const LoadingSkeleton = ({ count = 4, type = "card" }) => {
  return (
    <div className={`skeleton-grid ${type === "list" ? "skeleton-list" : ""}`}>
      {Array(count).fill(0).map((_, i) => (
        <div key={i} className="skeleton-card">
          <div className="skeleton-image"></div>
          <div className="skeleton-text header"></div>
          <div className="skeleton-text body"></div>
          <div className="skeleton-text body short"></div>
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;
