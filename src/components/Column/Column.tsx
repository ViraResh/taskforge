import { ClipboardList } from 'lucide-react';
import { useDroppable } from '@dnd-kit/core';
import TaskCard from '../TaskCard/TaskCard';
import type { Task, TaskStatus } from '../../types/task.types';

interface ColumnProps {
    title: string;
    status: TaskStatus;
    tasks: Task[];
    onStatusChange: (taskId: number, status: TaskStatus) => void;
    isDragging: boolean;
    onTaskClick: (task: Task) => void;
}

const statusColors: Record<TaskStatus, string> = {
    todo: 'bg-slate-500',
    inProgress: 'bg-blue-500',
    done: 'bg-green-500',
};

function Column({
                    title,
                    status,
                    tasks,
                    onStatusChange,
                    onTaskClick,
                    isDragging,
                }: ColumnProps) {
    const { setNodeRef, isOver } = useDroppable({
        id: status,
    });

    return (
        <div
            ref={setNodeRef}
            className={`flex flex-col flex-1 min-w-0 rounded-xl p-4 transition-all duration-300 ${
                isDragging
                    ? 'min-h-[calc(100vh-12rem)]'
                    : 'min-h-80'
            } ${
                isOver ? 'bg-blue-100' : 'bg-slate-200'
            }`}
        >
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                <span
                    className={`h-2.5 w-2.5 rounded-full ${statusColors[status]}`}
                />

                            <h2 className="font-semibold text-slate-700">
                                {title}
                            </h2>
                        </div>

                <span className="min-w-7 rounded-md bg-white px-2 py-1 text-center text-xs font-semibold text-slate-600">
                    {tasks.length}
                </span>
            </div>


            <div className="flex flex-1 flex-col gap-3">
                {tasks.length > 0 ? (
                    tasks.map((task) => (
                        <TaskCard
                            key={task.id}
                            id={task.id}
                            title={task.title}
                            description={task.description}
                            status={task.status}
                            priority={task.priority}
                            category={task.category}
                            aiGenerated={task.aiGenerated}
                            onStatusChange={onStatusChange}
                            onClick={() => onTaskClick(task)}
                        />
                    ))
                ) : (
                    <div className="flex flex-1 flex-col items-center justify-center text-slate-400 py-8">
                    <ClipboardList size={32} strokeWidth={1.5} />
                        <p className="text-sm mt-2">No tasks yet</p>
                    </div>
                )}
            </div>

        </div>
    );
}

export default Column;
