import React, { useState } from 'react';
import type { Goal, GoalCategory, GoalPriority, GoalStatus } from '../types';
import ProgressBar from './ProgressBar';

interface GoalCardProps {
  goal: Goal;
  onEdit: (goal: Goal) => void;
  onDelete: (id: string) => void;
  onProgressChange: (id: string, progress: number) => void;
}

const CATEGORY_ICONS: Record<GoalCategory, string> = {
  health: '💪',
  career: '💼',
  finance: '💰',
  education: '📚',
  relationships: '❤️',
  personal: '🌱',
  other: '⭐',
};

const PRIORITY_LABELS: Record<GoalPriority, string> = {
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};

const STATUS_LABELS: Record<GoalStatus, string> = {
  todo: 'To Do',
  'in-progress': 'In Progress',
  completed: 'Completed',
};

function isOverdue(deadline: string, status: GoalStatus): boolean {
  return !!deadline && new Date(deadline) < new Date() && status !== 'completed';
}

function formatDate(iso: string): string {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

const GoalCard: React.FC<GoalCardProps> = ({
  goal,
  onEdit,
  onDelete,
  onProgressChange,
}) => {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [localProgress, setLocalProgress] = useState(goal.progress);
  const overdue = isOverdue(goal.deadline, goal.status);

  const handleProgressBlur = () => {
    onProgressChange(goal.id, localProgress);
  };

  const handleProgressKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onProgressChange(goal.id, localProgress);
    }
  };

  return (
    <div className={`goal-card goal-card--${goal.priority} ${goal.status === 'completed' ? 'goal-card--completed' : ''}`}>
      <div className="goal-card__header">
        <span className="goal-card__icon" title={goal.category}>
          {CATEGORY_ICONS[goal.category]}
        </span>
        <div className="goal-card__meta">
          <span className={`badge badge--priority badge--${goal.priority}`}>
            {PRIORITY_LABELS[goal.priority]}
          </span>
          <span className={`badge badge--status badge--${goal.status}`}>
            {STATUS_LABELS[goal.status]}
          </span>
          {overdue && <span className="badge badge--overdue">Overdue</span>}
        </div>
        <div className="goal-card__actions">
          <button
            className="btn btn--icon"
            title="Edit goal"
            onClick={() => onEdit(goal)}
          >
            ✏️
          </button>
          {confirmDelete ? (
            <>
              <button
                className="btn btn--icon btn--danger"
                title="Confirm delete"
                onClick={() => onDelete(goal.id)}
              >
                ✓
              </button>
              <button
                className="btn btn--icon"
                title="Cancel"
                onClick={() => setConfirmDelete(false)}
              >
                ✕
              </button>
            </>
          ) : (
            <button
              className="btn btn--icon"
              title="Delete goal"
              onClick={() => setConfirmDelete(true)}
            >
              🗑️
            </button>
          )}
        </div>
      </div>

      <h3 className="goal-card__title">{goal.title}</h3>

      {goal.description && (
        <p className="goal-card__description">{goal.description}</p>
      )}

      {goal.deadline && (
        <p className={`goal-card__deadline ${overdue ? 'goal-card__deadline--overdue' : ''}`}>
          📅 {overdue ? 'Overdue – ' : 'Due: '}
          {formatDate(goal.deadline)}
        </p>
      )}

      <div className="goal-card__progress">
        <ProgressBar progress={goal.progress} />
        <div className="goal-card__progress-input">
          <label htmlFor={`progress-${goal.id}`} className="sr-only">
            Update progress
          </label>
          <input
            id={`progress-${goal.id}`}
            type="range"
            min={0}
            max={100}
            step={5}
            value={localProgress}
            onChange={(e) => setLocalProgress(Number(e.target.value))}
            onMouseUp={handleProgressBlur}
            onTouchEnd={handleProgressBlur}
            onKeyDown={handleProgressKeyDown}
            className="progress-slider"
            title="Drag to update progress"
          />
        </div>
      </div>

      <p className="goal-card__category">
        {goal.category.charAt(0).toUpperCase() + goal.category.slice(1)}
      </p>
    </div>
  );
};

export default GoalCard;
