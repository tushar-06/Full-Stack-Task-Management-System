import React from 'react';

const DashboardCard = ({ title, value, icon: Icon, type }) => {
  return (
    <div className={`card-stat glass-panel ${type}`}>
      <div className="card-stat-header">
        <span className="card-stat-title">{title}</span>
        <div className="card-stat-icon">
          <Icon size={20} />
        </div>
      </div>
      <div className="card-stat-value">{value}</div>
    </div>
  );
};

export default DashboardCard;
