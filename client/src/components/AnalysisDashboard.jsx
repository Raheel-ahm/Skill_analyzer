import React from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Lightbulb, RotateCcw, FileCheck2 } from 'lucide-react';

const AnalysisDashboard = ({ data, onReset }) => {
  if (!data) return null;

  return (
    <div className="dashboard-wrapper" style={{ width: '100%' }}>
      {/* SVG Gradient definition for the circular progress bar */}
      <svg style={{ height: 0, width: 0 }}>
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--accent-primary)" />
            <stop offset="100%" stopColor="var(--accent-secondary)" />
          </linearGradient>
        </defs>
      </svg>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <FileCheck2 className="text-gradient" /> 
          Analysis Results
        </h2>
        <button 
          onClick={onReset}
          style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            color: 'var(--text-primary)',
            padding: '0.5rem 1rem',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            cursor: 'pointer',
            transition: 'all 0.2s'
          }}
          onMouseOver={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
          onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
        >
          <RotateCcw size={16} /> Analyze Another
        </button>
      </div>

      <div className="dashboard-grid">
        {/* Left Column: Score */}
        <motion.div 
          className="glass-panel score-card"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="score-wrapper">
            <CircularProgressbar
              value={data.atsScore}
              text={`${data.atsScore}%`}
              styles={buildStyles({
                pathColor: `url(#gradient)`,
                textColor: 'var(--text-primary)',
                trailColor: 'rgba(255,255,255,0.05)',
                pathTransitionDuration: 1.5,
              })}
            />
          </div>
          <h3 style={{ marginBottom: '0.5rem' }}>Overall ATS Score</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Based on industry standards, keyword density, and formatting.
          </p>
        </motion.div>

        {/* Right Column: Details */}
        <div className="details-panel">
          {/* Found Keywords */}
          <motion.div 
            className="glass-panel p-4"
            style={{ padding: '1.5rem' }}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="section-title">
              <CheckCircle color="var(--success)" size={20} /> Strong Keywords Found
            </h3>
            <div className="keywords-container">
              {data.foundKeywords && data.foundKeywords.length > 0 ? (
                data.foundKeywords.map((kw, i) => (
                  <span key={i} className="keyword-pill found">{kw}</span>
                ))
              ) : (
                <p style={{ color: 'var(--text-secondary)' }}>No strong keywords identified.</p>
              )}
            </div>
          </motion.div>

          {/* Missing Keywords */}
          <motion.div 
            className="glass-panel p-4"
            style={{ padding: '1.5rem' }}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="section-title">
              <XCircle color="var(--danger)" size={20} /> Missing Keywords (Suggested)
            </h3>
            <div className="keywords-container">
              {data.missingKeywords && data.missingKeywords.length > 0 ? (
                data.missingKeywords.map((kw, i) => (
                  <span key={i} className="keyword-pill missing">{kw}</span>
                ))
              ) : (
                <p style={{ color: 'var(--text-secondary)' }}>No critical keywords missing.</p>
              )}
            </div>
          </motion.div>

          {/* Suggestions */}
          <motion.div 
            className="glass-panel"
            style={{ padding: '1.5rem' }}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="section-title">
              <Lightbulb color="var(--accent-primary)" size={20} /> AI Suggestions
            </h3>
            <ul className="suggestions-list">
              {data.suggestions && data.suggestions.length > 0 ? (
                data.suggestions.map((suggestion, i) => (
                  <li key={i} className="suggestion-item">
                    <Lightbulb size={18} className="suggestion-icon" />
                    <span>{suggestion}</span>
                  </li>
                ))
              ) : (
                <p style={{ color: 'var(--text-secondary)' }}>Your resume looks great! No major suggestions right now.</p>
              )}
            </ul>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisDashboard;
