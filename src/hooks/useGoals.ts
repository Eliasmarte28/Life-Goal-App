import { useState, useCallback } from 'react';
import type { Goal, GoalCategory, GoalStatus } from '../types';
import { loadGoals, saveGoals } from '../utils/storage';

function generateId(): string {
  return `goal-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export type GoalInput = Omit<Goal, 'id' | 'createdAt' | 'updatedAt'>;

export function useGoals() {
  const [goals, setGoals] = useState<Goal[]>(() => loadGoals());

  const addGoal = useCallback((input: GoalInput) => {
    const now = new Date().toISOString();
    const newGoal: Goal = {
      ...input,
      id: generateId(),
      createdAt: now,
      updatedAt: now,
    };
    setGoals((prev) => {
      const updated = [newGoal, ...prev];
      saveGoals(updated);
      return updated;
    });
  }, []);

  const updateGoal = useCallback((id: string, changes: Partial<GoalInput>) => {
    setGoals((prev) => {
      const updated = prev.map((g) =>
        g.id === id ? { ...g, ...changes, updatedAt: new Date().toISOString() } : g
      );
      saveGoals(updated);
      return updated;
    });
  }, []);

  const deleteGoal = useCallback((id: string) => {
    setGoals((prev) => {
      const updated = prev.filter((g) => g.id !== id);
      saveGoals(updated);
      return updated;
    });
  }, []);

  const updateProgress = useCallback((id: string, progress: number) => {
    const clamped = Math.max(0, Math.min(100, progress));
    const status: GoalStatus =
      clamped === 100 ? 'completed' : clamped > 0 ? 'in-progress' : 'todo';
    updateGoal(id, { progress: clamped, status });
  }, [updateGoal]);

  const stats = {
    total: goals.length,
    completed: goals.filter((g) => g.status === 'completed').length,
    inProgress: goals.filter((g) => g.status === 'in-progress').length,
    todo: goals.filter((g) => g.status === 'todo').length,
    byCategory: (Object.entries(
      goals.reduce<Record<string, number>>((acc, g) => {
        acc[g.category] = (acc[g.category] ?? 0) + 1;
        return acc;
      }, {})
    ) as [GoalCategory, number][]),
    avgProgress:
      goals.length > 0
        ? Math.round(goals.reduce((s, g) => s + g.progress, 0) / goals.length)
        : 0,
    overdue: goals.filter(
      (g) =>
        g.deadline &&
        new Date(g.deadline) < new Date() &&
        g.status !== 'completed'
    ).length,
  };

  return { goals, addGoal, updateGoal, deleteGoal, updateProgress, stats };
}
