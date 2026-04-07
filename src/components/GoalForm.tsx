import React, { useState } from 'react';
import type { Goal, GoalCategory, GoalPriority, GoalStatus } from '../types';
import type { GoalInput } from '../hooks/useGoals';

interface GoalFormProps {
  initial?: Goal | null;
  onSubmit: (input: GoalInput) => void;
  onCancel: () => void;
}

const CATEGORIES: { value: GoalCategory; label: string; icon: string }[] = [
  { value: 'health', label: 'Health & Fitness', icon: '💪' },
  { value: 'career', label: 'Career', icon: '💼' },
  { value: 'finance', label: 'Finance', icon: '💰' },
  { value: 'education', label: 'Education', icon: '📚' },
  { value: 'relationships', label: 'Relationships', icon: '❤️' },
  { value: 'personal', label: 'Personal Growth', icon: '🌱' },
  { value: 'other', label: 'Other', icon: '⭐' },
];

const PRIORITIES: { value: GoalPriority; label: string }[] = [
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
];

const STATUSES: { value: GoalStatus; label: string }[] = [
  { value: 'todo', label: 'To Do' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
];

function todayStr(): string {
  return new Date().toISOString().split('T')[0];
}

interface FormState {
  title: string;
  description: string;
  category: GoalCategory;
  priority: GoalPriority;
  status: GoalStatus;
  progress: number;
  deadline: string;
}

function buildFormState(initial?: Goal | null): FormState {
  if (initial) {
    return {
      title: initial.title,
      description: initial.description,
      category: initial.category,
      priority: initial.priority,
      status: initial.status,
      progress: initial.progress,
      deadline: initial.deadline ? initial.deadline.split('T')[0] : '',
    };
  }
  return {
    title: '',
    description: '',
    category: 'personal',
    priority: 'medium',
    status: 'todo',
    progress: 0,
    deadline: '',
  };
}

const GoalForm: React.FC<GoalFormProps> = ({ initial, onSubmit, onCancel }) => {
  const [form, setForm] = useState<FormState>(() => buildFormState(initial));
  const [error, setError] = useState('');

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError('Goal title is required.');
      return;
    }
    onSubmit({
      title: form.title.trim(),
      description: form.description.trim(),
      category: form.category,
      priority: form.priority,
      status: form.status,
      progress: form.progress,
      deadline: form.deadline ? new Date(form.deadline).toISOString() : '',
    });
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Goal form">
      <div className="modal">
        <div className="modal__header">
          <h2 className="modal__title">{initial ? 'Edit Goal' : 'Add New Goal'}</h2>
          <button className="btn btn--icon" onClick={onCancel} title="Close">
            ✕
          </button>
        </div>

        <form className="goal-form" onSubmit={handleSubmit} noValidate>
          {error && <p className="form-error">{error}</p>}

          <div className="form-group">
            <label className="form-label" htmlFor="goal-title">
              Title *
            </label>
            <input
              id="goal-title"
              className="form-input"
              type="text"
              placeholder="What do you want to achieve?"
              value={form.title}
              onChange={(e) => set('title', e.target.value)}
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="goal-description">
              Description
            </label>
            <textarea
              id="goal-description"
              className="form-input form-textarea"
              placeholder="Describe your goal in more detail..."
              value={form.description}
              onChange={(e) => set('description', e.target.value)}
              rows={3}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="goal-category">
                Category
              </label>
              <select
                id="goal-category"
                className="form-input form-select"
                value={form.category}
                onChange={(e) => set('category', e.target.value as GoalCategory)}
              >
                {CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.icon} {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="goal-priority">
                Priority
              </label>
              <select
                id="goal-priority"
                className="form-input form-select"
                value={form.priority}
                onChange={(e) => set('priority', e.target.value as GoalPriority)}
              >
                {PRIORITIES.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="goal-status">
                Status
              </label>
              <select
                id="goal-status"
                className="form-input form-select"
                value={form.status}
                onChange={(e) => set('status', e.target.value as GoalStatus)}
              >
                {STATUSES.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="goal-deadline">
                Deadline
              </label>
              <input
                id="goal-deadline"
                className="form-input"
                type="date"
                value={form.deadline}
                min={todayStr()}
                onChange={(e) => set('deadline', e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="goal-progress">
              Progress: {form.progress}%
            </label>
            <input
              id="goal-progress"
              type="range"
              min={0}
              max={100}
              step={5}
              value={form.progress}
              onChange={(e) => set('progress', Number(e.target.value))}
              className="progress-slider"
            />
          </div>

          <div className="form-actions">
            <button type="button" className="btn btn--secondary" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn--primary">
              {initial ? 'Save Changes' : 'Add Goal'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default GoalForm;

