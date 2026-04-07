import React from 'react';

interface StatsBarProps {
  total: number;
  completed: number;
  inProgress: number;
  todo: number;
  avgProgress: number;
  overdue: number;
}

const StatsBar: React.FC<StatsBarProps> = ({
  total,
  completed,
  inProgress,
  todo,
  avgProgress,
  overdue,
}) => {
  return (
    <div className="stats-bar">
      <div className="stat-card">
        <span className="stat-card__value">{total}</span>
        <span className="stat-card__label">Total Goals</span>
      </div>
      <div className="stat-card stat-card--success">
        <span className="stat-card__value">{completed}</span>
        <span className="stat-card__label">Completed</span>
      </div>
      <div className="stat-card stat-card--primary">
        <span className="stat-card__value">{inProgress}</span>
        <span className="stat-card__label">In Progress</span>
      </div>
      <div className="stat-card stat-card--muted">
        <span className="stat-card__value">{todo}</span>
        <span className="stat-card__label">To Do</span>
      </div>
      <div className="stat-card stat-card--accent">
        <span className="stat-card__value">{avgProgress}%</span>
        <span className="stat-card__label">Avg Progress</span>
      </div>
      {overdue > 0 && (
        <div className="stat-card stat-card--danger">
          <span className="stat-card__value">{overdue}</span>
          <span className="stat-card__label">Overdue</span>
        </div>
      )}
    </div>
  );
};

export default StatsBar;
