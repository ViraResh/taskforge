import { useEffect, useState } from 'react';
import type { Task } from '../types/task.types';

const STORAGE_KEY = 'taskforge-tasks';

const initialTasks: Task[] = [
    {
        id: 1,
        title: 'Create project',
        description: 'Set up React and Tailwind',
        status: 'todo',
    },
    {
        id: 2,
        title: 'Build board',
        description: 'Create the main board layout',
        status: 'inProgress',
    },
    {
        id: 3,
        title: 'Create components',
        description: 'Build reusable components',
        status: 'done',
    },
];

export function useTasks() {
    const [tasks, setTasks] = useState<Task[]>(() => {
        try {
            const savedTasks = localStorage.getItem(STORAGE_KEY);

            if (savedTasks !== null) {
                const parsedTasks: unknown = JSON.parse(savedTasks);

                if (Array.isArray(parsedTasks)) {
                    return parsedTasks as Task[];
                }
            }
        } catch (error) {
            console.error('Failed to load tasks:', error);
        }

        return initialTasks;
    });

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
        } catch (error) {
            console.error('Failed to save tasks:', error);
        }
    }, [tasks]);

    return {
        tasks,
        setTasks,
    };
}