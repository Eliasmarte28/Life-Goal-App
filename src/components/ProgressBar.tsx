import React from 'react';

interface ProgressBarProps {
  progress: number;
  size?: 'sm' | 'md';
  showLabel?: boolean;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  size = 'md',
  showLabel = true,
}) => {
  const color =
    progress === 100
      ? 'var(--color-success)'
      : progress >= 50
      ? 'var(--color-primary)'
      : progress > 0
      ? 'var(--color-warning)'
      : 'var(--color-muted)';

  return (
    <div className="progress-bar-wrapper">
      {showLabel && (
        <span className="progress-label">{progress}%</span>
      )}
      <div
        className={`progress-track progress-track--${size}`}
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="progress-fill"
          style={{ width: `${progress}%`, background: color }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
