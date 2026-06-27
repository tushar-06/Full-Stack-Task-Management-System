import React from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="glass-panel empty-state" style={{ maxWidth: '500px', margin: '4rem auto', padding: '3rem' }}>
      <HelpCircle size={64} color="var(--primary)" style={{ animation: 'spin 8s linear infinite' }} />
      <h2 style={{ fontSize: '2rem', fontWeight: 800, marginTop: '1.5rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>404</h2>
      <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: '1rem' }}>Page Not Found</h3>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
        The page you are looking for doesn't exist, was moved, or has been removed from the application workspace.
      </p>
      <Link to="/" className="btn btn-primary" style={{ textDecoration: 'none' }}>
        <ArrowLeft size={16} /> Back to Dashboard
      </Link>
    </div>
  );
};

export default NotFound;
