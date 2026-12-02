import type {
    TaskStatus,
    TaskPriority,
    TaskCategory,
} from '../../types/task.types';

import { Sparkles } from 'lucide-react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface TaskCardProps {
    id: number;
    title: string;
    description: string;
    status: TaskStatus;
    priority?: TaskPriority;
    category?: TaskCategory;
    aiGenerated?: boolean;
    onStatusChange: (taskId: number, status: TaskStatus) => void;
    onClick: () => void;
}

function TaskCard({
          id,
          title,
          description,
          status,
          priority,
          category,
          aiGenerated,
          onStatusChange,
          onClick,
      }: TaskCardProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        isDragging,
    } = useDraggable({ id });

    const cardRef = useRef<HTMLDivElement | null>(null);

    const setRefs = (node: HTMLDivElement | null) => {
        setNodeRef(node);
        cardRef.current = node;
    };
    useLayoutEffect(() => {
        if (!cardRef.current || isDragging) return;

        gsap.to(cardRef.current, {
            scale: 1,
            duration: 0.2,
            ease: 'power2.out',
            overwrite: true,
        });
    }, [isDragging]);

    const priorityStyles: Record<TaskPriority, string> = {
        low: 'bg-green-100 text-green-700',
        medium: 'bg-amber-100 text-amber-700',
        high: 'bg-red-100 text-red-700',
    };

    return (
        <div
            ref={setRefs}
            data-flip-id={`task-${id}`}
            onClick={onClick}
            style={{
                transform: CSS.Translate.toString(transform),
                visibility: isDragging ? 'hidden' : 'visible',
            }}
            className="flex bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden"
        >
            {/* Drag handle */}
            <button
                type="button"
                {...listeners}
                {...attributes}
                onClick={(event) => event.stopPropagation()}
                className="w-8 shrink-0 flex items-center justify-center
                           text-slate-400 hover:text-slate-600
                           hover:bg-slate-50 cursor-grab active:cursor-grabbing
                           border-r border-slate-100"
                aria-label="Перетягнути завдання"
            >
                <span className="text-xl">⠿</span>
            </button>

            {/* Card content */}
            <div className="flex-1 min-w-0 p-4">
                <h3 className="font-medium text-slate-800">
                    {title}
                </h3>

                <p className="text-sm text-slate-500 mt-2">
                    {description}
                </p>

                <div className="flex flex-wrap items-center gap-2 mt-3">
                    {priority && (
                        <span
                            className={`px-2 py-1 rounded-md text-xs font-medium capitalize ${priorityStyles[priority]}`}
                        >
                        {priority}
                    </span>
                                )}

                                {category && (
                                    <span className="px-2 py-1 rounded-md text-xs font-medium capitalize bg-slate-100 text-slate-600">
                        {category}
                    </span>
                                )}

                                {aiGenerated && (
                                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium bg-violet-100 text-violet-700">
                        <Sparkles size={12} />
                        AI
                    </span>
                    )}
                </div>

                <div className="mt-4">
                    <label className="text-xs text-slate-500 block mb-1">
                        Status
                    </label>

                    <select
                        value={status}
                        onChange={(event) =>
                            onStatusChange(id, event.target.value as TaskStatus)
                        }
                        className="w-full border border-slate-200 rounded-md p-2 text-sm bg-white"
                    >
                        <option value="todo">To Do</option>
                        <option value="inProgress">In Progress</option>
                        <option value="done">Done</option>
                    </select>
                </div>
            </div>
        </div>
    );
}

export default TaskCard;