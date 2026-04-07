export type GoalCategory =
  | 'health'
  | 'career'
  | 'finance'
  | 'education'
  | 'relationships'
  | 'personal'
  | 'other';

export type GoalPriority = 'high' | 'medium' | 'low';

export type GoalStatus = 'todo' | 'in-progress' | 'completed';

export interface Goal {
  id: string;
  title: string;
  description: string;
  category: GoalCategory;
  priority: GoalPriority;
  status: GoalStatus;
  progress: number; // 0–100
  deadline: string; // ISO date string or empty
  createdAt: string;
  updatedAt: string;
}

export interface GoalFilters {
  search: string;
  category: GoalCategory | 'all';
  priority: GoalPriority | 'all';
  status: GoalStatus | 'all';
}

export type SortField = 'createdAt' | 'deadline' | 'priority' | 'progress' | 'title';
export type SortDirection = 'asc' | 'desc';
