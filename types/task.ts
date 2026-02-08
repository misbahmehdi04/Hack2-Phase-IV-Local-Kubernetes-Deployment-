// Task-related type definitions

export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string; // ISO date string
  dueDate?: string; // ISO date string (optional)
}

export interface TaskCreationPayload {
  title: string;
  description?: string;
  completed?: boolean;
  dueDate?: string;
}

export type FilterStatus = 'all' | 'completed' | 'pending';

export interface FilterState {
  status: FilterStatus;
}

export type SortField = 'createdAt' | 'dueDate' | 'title';
export type SortDirection = 'asc' | 'desc';

export interface SortState {
  field: SortField;
  direction: SortDirection;
}

export interface TaskFilters {
  filter: FilterState;
  sort: SortState;
}