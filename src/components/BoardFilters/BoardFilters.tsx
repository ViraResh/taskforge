import { Search, RotateCcw } from 'lucide-react';
import type {
    TaskPriority,
    TaskCategory,
} from '../../types/task.types';

export type FilterValue<T extends string> = T | 'all';
export type TaskSourceFilter = 'all' | 'ai' | 'manual';

export interface BoardFilterValues {
    search: string;
    priority: FilterValue<TaskPriority>;
    category: FilterValue<TaskCategory>;
    source: TaskSourceFilter;
}

interface BoardFiltersProps {
    filters: BoardFilterValues;
    onChange: (filters: BoardFilterValues) => void;
}

export const initialBoardFilters: BoardFilterValues = {
    search: '',
    priority: 'all',
    category: 'all',
    source: 'all',
};

function BoardFilters({ filters, onChange }: BoardFiltersProps) {
    const updateFilters = (updates: Partial<BoardFilterValues>) => {
        onChange({ ...filters, ...updates });
    };

    const hasActiveFilters =
        filters.search.trim() !== '' ||
        filters.priority !== 'all' ||
        filters.category !== 'all' ||
        filters.source !== 'all';

    return (
        <div className="mb-6 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center gap-3">
                <div className="flex min-w-56 flex-1 items-center gap-2 rounded-lg border border-slate-200 px-3">
                    <Search size={18} className="shrink-0 text-slate-400" />

                    <input
                        type="search"
                        aria-label="Search tasks"
                        placeholder="Search tasks..."
                        value={filters.search}
                        onChange={(event) =>
                            updateFilters({ search: event.target.value })
                        }
                        className="w-full bg-transparent py-2.5 text-sm text-slate-700 outline-none"
                    />
                </div>

                <select
                    aria-label="Filter by priority"
                    value={filters.priority}
                    onChange={(event) =>
                        updateFilters({
                            priority: event.target.value as BoardFilterValues['priority'],
                        })
                    }
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700"
                >
                    <option value="all">All priorities</option>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>

                <select
                    aria-label="Filter by category"
                    value={filters.category}
                    onChange={(event) =>
                        updateFilters({
                            category: event.target.value as BoardFilterValues['category'],
                        })
                    }
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700"
                >
                    <option value="all">All categories</option>
                    <option value="frontend">Frontend</option>
                    <option value="backend">Backend</option>
                    <option value="testing">Testing</option>
                    <option value="other">Other</option>
                </select>

                <select
                    aria-label="Filter by task source"
                    value={filters.source}
                    onChange={(event) =>
                        updateFilters({
                            source: event.target.value as TaskSourceFilter,
                        })
                    }
                    className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700"
                >
                    <option value="all">All tasks</option>
                    <option value="ai">AI Generated</option>
                    <option value="manual">Manual</option>
                </select>

                {hasActiveFilters && (
                    <button
                        type="button"
                        onClick={() => onChange({ ...initialBoardFilters })}
                        className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                    >
                        <RotateCcw size={16} />
                        Clear
                    </button>
                )}
            </div>
        </div>
    );
}

export default BoardFilters;