import React from 'react';
import type { GoalCategory, GoalFilters, GoalPriority, GoalStatus, SortDirection, SortField } from '../types';

interface GoalFilterBarProps {
  filters: GoalFilters;
  sortField: SortField;
  sortDir: SortDirection;
  onFiltersChange: (f: Partial<GoalFilters>) => void;
  onSortChange: (field: SortField, dir: SortDirection) => void;
}

const CATEGORIES: { value: GoalCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All Categories' },
  { value: 'health', label: '💪 Health' },
  { value: 'career', label: '💼 Career' },
  { value: 'finance', label: '💰 Finance' },
  { value: 'education', label: '📚 Education' },
  { value: 'relationships', label: '❤️ Relationships' },
  { value: 'personal', label: '🌱 Personal' },
  { value: 'other', label: '⭐ Other' },
];

const PRIORITIES: { value: GoalPriority | 'all'; label: string }[] = [
  { value: 'all', label: 'All Priorities' },
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
];

const STATUSES: { value: GoalStatus | 'all'; label: string }[] = [
  { value: 'all', label: 'All Statuses' },
  { value: 'todo', label: 'To Do' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
];

const SORT_FIELDS: { value: SortField; label: string }[] = [
  { value: 'createdAt', label: 'Date Added' },
  { value: 'deadline', label: 'Deadline' },
  { value: 'priority', label: 'Priority' },
  { value: 'progress', label: 'Progress' },
  { value: 'title', label: 'Title' },
];

const GoalFilterBar: React.FC<GoalFilterBarProps> = ({
  filters,
  sortField,
  sortDir,
  onFiltersChange,
  onSortChange,
}) => {
  return (
    <div className="filter-bar">
      <div className="filter-bar__search">
        <span className="filter-bar__search-icon">🔍</span>
        <input
          className="form-input filter-bar__search-input"
          type="search"
          placeholder="Search goals..."
          value={filters.search}
          onChange={(e) => onFiltersChange({ search: e.target.value })}
        />
      </div>

      <div className="filter-bar__selects">
        <select
          className="form-input form-select filter-select"
          value={filters.category}
          onChange={(e) =>
            onFiltersChange({ category: e.target.value as GoalCategory | 'all' })
          }
        >
          {CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>

        <select
          className="form-input form-select filter-select"
          value={filters.priority}
          onChange={(e) =>
            onFiltersChange({ priority: e.target.value as GoalPriority | 'all' })
          }
        >
          {PRIORITIES.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
        </select>

        <select
          className="form-input form-select filter-select"
          value={filters.status}
          onChange={(e) =>
            onFiltersChange({ status: e.target.value as GoalStatus | 'all' })
          }
        >
          {STATUSES.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>

        <div className="sort-controls">
          <select
            className="form-input form-select filter-select"
            value={sortField}
            onChange={(e) => onSortChange(e.target.value as SortField, sortDir)}
          >
            {SORT_FIELDS.map((f) => (
              <option key={f.value} value={f.value}>
                Sort: {f.label}
              </option>
            ))}
          </select>
          <button
            className="btn btn--icon sort-dir-btn"
            title={sortDir === 'asc' ? 'Ascending' : 'Descending'}
            onClick={() => onSortChange(sortField, sortDir === 'asc' ? 'desc' : 'asc')}
          >
            {sortDir === 'asc' ? '↑' : '↓'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default GoalFilterBar;
