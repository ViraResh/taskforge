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
            <h2 className="text-lg font-semibold mb-4">
                {title}
            </h2>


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
