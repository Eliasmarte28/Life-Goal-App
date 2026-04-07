import { useState, useMemo, useCallback } from 'react';
import './App.css';
import { useGoals } from './hooks/useGoals';
import type { Goal, GoalFilters, SortDirection, SortField } from './types';
import GoalCard from './components/GoalCard';
import GoalForm from './components/GoalForm';
import GoalFilterBar from './components/GoalFilterBar';
import StatsBar from './components/StatsBar';
import type { GoalInput } from './hooks/useGoals';

const PRIORITY_ORDER: Record<string, number> = { high: 0, medium: 1, low: 2 };

function App() {
  const { goals, addGoal, updateGoal, deleteGoal, updateProgress, stats } = useGoals();

  const [showForm, setShowForm] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);

  const [filters, setFilters] = useState<GoalFilters>({
    search: '',
    category: 'all',
    priority: 'all',
    status: 'all',
  });

  const [sortField, setSortField] = useState<SortField>('createdAt');
  const [sortDir, setSortDir] = useState<SortDirection>('desc');

  const handleFiltersChange = useCallback((partial: Partial<GoalFilters>) => {
    setFilters((prev) => ({ ...prev, ...partial }));
  }, []);

  const handleSortChange = useCallback((field: SortField, dir: SortDirection) => {
    setSortField(field);
    setSortDir(dir);
  }, []);

  const handleAddGoal = useCallback(
    (input: GoalInput) => {
      addGoal(input);
      setShowForm(false);
    },
    [addGoal]
  );

  const handleEditGoal = useCallback(
    (input: GoalInput) => {
      if (!editingGoal) return;
      updateGoal(editingGoal.id, input);
      setEditingGoal(null);
    },
    [editingGoal, updateGoal]
  );

  const openEdit = useCallback((goal: Goal) => {
    setEditingGoal(goal);
    setShowForm(false);
  }, []);

  const filteredAndSorted = useMemo(() => {
    let result = goals.filter((g) => {
      if (filters.search) {
        const q = filters.search.toLowerCase();
        if (
          !g.title.toLowerCase().includes(q) &&
          !g.description.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      if (filters.category !== 'all' && g.category !== filters.category) return false;
      if (filters.priority !== 'all' && g.priority !== filters.priority) return false;
      if (filters.status !== 'all' && g.status !== filters.status) return false;
      return true;
    });

    result = [...result].sort((a, b) => {
      let cmp = 0;
      switch (sortField) {
        case 'title':
          cmp = a.title.localeCompare(b.title);
          break;
        case 'priority':
          cmp = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
          break;
        case 'progress':
          cmp = a.progress - b.progress;
          break;
        case 'deadline':
          if (!a.deadline && !b.deadline) cmp = 0;
          else if (!a.deadline) cmp = 1;
          else if (!b.deadline) cmp = -1;
          else cmp = new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
          break;
        case 'createdAt':
        default:
          cmp = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      return sortDir === 'asc' ? cmp : -cmp;
    });

    return result;
  }, [goals, filters, sortField, sortDir]);

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header__inner">
          <div className="app-header__brand">
            <span className="app-header__logo">🎯</span>
            <div>
              <h1 className="app-header__title">Life Goals</h1>
              <p className="app-header__subtitle">Track, measure and achieve your dreams</p>
            </div>
          </div>
          <button
            className="btn btn--primary btn--add"
            onClick={() => {
              setEditingGoal(null);
              setShowForm(true);
            }}
          >
            + Add Goal
          </button>
        </div>
      </header>

      <main className="app-main">
        <StatsBar
          total={stats.total}
          completed={stats.completed}
          inProgress={stats.inProgress}
          todo={stats.todo}
          avgProgress={stats.avgProgress}
          overdue={stats.overdue}
        />

        <GoalFilterBar
          filters={filters}
          sortField={sortField}
          sortDir={sortDir}
          onFiltersChange={handleFiltersChange}
          onSortChange={handleSortChange}
        />

        {filteredAndSorted.length === 0 ? (
          <div className="empty-state">
            {goals.length === 0 ? (
              <>
                <span className="empty-state__icon">🎯</span>
                <h2>No goals yet</h2>
                <p>Start by adding your first life goal!</p>
                <button
                  className="btn btn--primary"
                  onClick={() => setShowForm(true)}
                >
                  + Add Your First Goal
                </button>
              </>
            ) : (
              <>
                <span className="empty-state__icon">🔍</span>
                <h2>No goals match your filters</h2>
                <p>Try adjusting the search or filters above.</p>
              </>
            )}
          </div>
        ) : (
          <div className="goal-grid">
            {filteredAndSorted.map((goal) => (
              <GoalCard
                key={goal.id}
                goal={goal}
                onEdit={openEdit}
                onDelete={deleteGoal}
                onProgressChange={updateProgress}
              />
            ))}
          </div>
        )}
      </main>

      {(showForm || editingGoal) && (
        <GoalForm
          key={editingGoal?.id ?? 'new'}
          initial={editingGoal}
          onSubmit={editingGoal ? handleEditGoal : handleAddGoal}
          onCancel={() => {
            setShowForm(false);
            setEditingGoal(null);
          }}
        />
      )}
    </div>
  );
}

export default App;
