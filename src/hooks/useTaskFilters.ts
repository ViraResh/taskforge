import { useState, useMemo } from 'react';
import type { Task } from '../types/task.types';

import {
    initialBoardFilters,
    type BoardFilterValues,
} from '../components/BoardFilters/BoardFilters';

export function useTaskFilters(tasks: Task[]) {
    const [filters, setFilters] =
        useState<BoardFilterValues>(initialBoardFilters);

    const filteredTasks = useMemo(() => {
        const query = filters.search.trim().toLowerCase();

        return tasks.filter((task) => {
            const matchesSearch =
                task.title.toLowerCase().includes(query) ||
                task.description.toLowerCase().includes(query);

            const matchesPriority =
                filters.priority === 'all' ||
                task.priority === filters.priority;

            const matchesCategory =
                filters.category === 'all' ||
                task.category === filters.category;

            const matchesSource =
                filters.source === 'all' ||
                (filters.source === 'ai' && task.aiGenerated === true) ||
                (filters.source === 'manual' && !task.aiGenerated);

            return (
                matchesSearch &&
                matchesPriority &&
                matchesCategory &&
                matchesSource
            );
        });
    }, [tasks, filters]);

    return {
        filters,
        setFilters,
        filteredTasks,
    };
}