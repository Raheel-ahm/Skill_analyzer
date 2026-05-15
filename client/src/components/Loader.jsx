import React from 'react';

const Loader = () => {
  return (
    <div className="glass-panel loader-container">
      <div className="spinner"></div>
      <h3 className="text-gradient">Analyzing Resume...</h3>
      <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem', textAlign: 'center' }}>
        Extracting keywords, calculating ATS score,<br/> and generating suggestions.
      </p>
    </div>
  );
};

export default Loader;
