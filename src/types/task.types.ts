export type TaskStatus = 'todo' | 'inProgress' | 'done';

export type TaskPriority = 'low' | 'medium' | 'high';

export type TaskCategory =
    | 'frontend'
    | 'backend'
    | 'testing'
    | 'other';

export interface Task {
    id: number;
    title: string;
    description: string;
    status: TaskStatus;
    priority?: TaskPriority;
    category?: TaskCategory;
    aiGenerated?: boolean;
}