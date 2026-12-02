import { useEffect, useRef, useState } from 'react';
import { X, Trash2, Save } from 'lucide-react';
import type {
    Task,
    TaskStatus,
    TaskPriority,
    TaskCategory,
} from '../../types/task.types';

interface TaskDetailsDrawerProps {
    task: Task;
    onClose: () => void;
    onSave: (task: Task) => void;
    onDelete: (taskId: number) => void;
}

function TaskDetailsDrawer({
                               task,
                               onClose,
                               onSave,
                               onDelete,
                           }: TaskDetailsDrawerProps) {
    const [formData, setFormData] = useState<Task>({ ...task });
    const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);

    const closeButtonRef = useRef<HTMLButtonElement>(null);

    const onCloseRef = useRef(onClose);

    useEffect(() => {
        onCloseRef.current = onClose;
    }, [onClose]);

    useEffect(() => {
        const previousActiveElement = document.activeElement;

        closeButtonRef.current?.focus();

        return () => {
            if (previousActiveElement instanceof HTMLElement) {
                previousActiveElement.focus();
            }
        };
    }, []);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key !== 'Escape') return;

            event.preventDefault();

            if (isDeleteConfirmOpen) {
                setIsDeleteConfirmOpen(false);
            } else {
                onCloseRef.current();
            }
        };

        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isDeleteConfirmOpen]);

    const handleSave = () => {
        if (!formData.title.trim()) return;

        onSave({
            ...formData,
            title: formData.title.trim(),
            description: formData.description.trim(),
        });
    };

    return (
        <div className="fixed inset-0 z-50">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/40"
                onClick={onClose}
            />

            {/* Drawer */}
            <aside
                role="dialog"
                aria-modal="true"
                aria-labelledby="task-details-title"
                className="absolute right-0 top-0 flex h-full w-full max-w-lg flex-col bg-white shadow-2xl"
            >
                {/* Header */}
                <div className="flex items-center justify-between border-b border-slate-200 p-6">
                    <h2
                        id="task-details-title"
                        className="text-xl font-semibold text-slate-800"
                    >
                        Task Details
                    </h2>

                    <button
                        ref={closeButtonRef}
                        type="button"
                        onClick={onClose}
                        aria-label="Close task details"
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Form */}
                <div className="flex-1 space-y-6 overflow-y-auto p-6">
                    <div>
                        <label
                            htmlFor="task-title"
                            className="mb-2 block text-sm font-medium text-slate-700"
                        >
                            Title
                        </label>

                        <input
                            id="task-title"
                            value={formData.title}
                            onChange={(event) =>
                                setFormData({
                                    ...formData,
                                    title: event.target.value,
                                })
                            }
                            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="task-description"
                            className="mb-2 block text-sm font-medium text-slate-700"
                        >
                            Description
                        </label>

                        <textarea
                            id="task-description"
                            rows={5}
                            value={formData.description}
                            onChange={(event) =>
                                setFormData({
                                    ...formData,
                                    description: event.target.value,
                                })
                            }
                            className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="task-status"
                            className="mb-2 block text-sm font-medium text-slate-700"
                        >
                            Status
                        </label>

                        <select
                            id="task-status"
                            value={formData.status}
                            onChange={(event) =>
                                setFormData({
                                    ...formData,
                                    status: event.target.value as TaskStatus,
                                })
                            }
                            className="w-full rounded-lg border border-slate-300 px-4 py-3"
                        >
                            <option value="todo">To Do</option>
                            <option value="inProgress">In Progress</option>
                            <option value="done">Done</option>
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label
                                htmlFor="task-priority"
                                className="mb-2 block text-sm font-medium text-slate-700"
                            >
                                Priority
                            </label>

                            <select
                                id="task-priority"
                                value={formData.priority ?? 'medium'}
                                onChange={(event) =>
                                    setFormData({
                                        ...formData,
                                        priority: event.target.value as TaskPriority,
                                    })
                                }
                                className="w-full rounded-lg border border-slate-300 px-4 py-3"
                            >
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                            </select>
                        </div>

                        <div>
                            <label
                                htmlFor="task-category"
                                className="mb-2 block text-sm font-medium text-slate-700"
                            >
                                Category
                            </label>

                            <select
                                id="task-category"
                                value={formData.category ?? 'other'}
                                onChange={(event) =>
                                    setFormData({
                                        ...formData,
                                        category: event.target.value as TaskCategory,
                                    })
                                }
                                className="w-full rounded-lg border border-slate-300 px-4 py-3"
                            >
                                <option value="frontend">Frontend</option>
                                <option value="backend">Backend</option>
                                <option value="testing">Testing</option>
                                <option value="other">Other</option>
                            </select>
                        </div>
                    </div>

                    {task.aiGenerated && (
                        <div className="rounded-lg bg-purple-50 px-4 py-3 text-sm text-purple-700">
                            This task was generated by AI.
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between border-t border-slate-200 p-6">
                    <button
                        type="button"
                        onClick={() => setIsDeleteConfirmOpen(true)}
                        className="flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                    >
                        <Trash2 size={17} />
                        Delete
                    </button>

                    <div className="flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
                        >
                            Cancel
                        </button>

                        <button
                            type="button"
                            onClick={handleSave}
                            disabled={!formData.title.trim()}
                            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                        >
                            <Save size={17} />
                            Save Changes
                        </button>
                    </div>
                </div>
            </aside>
            {isDeleteConfirmOpen && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/50 p-4">
                    <div
                        role="alertdialog"
                        aria-modal="true"
                        aria-labelledby="delete-confirm-title"
                        aria-describedby="delete-confirm-description"
                        className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl"
                    >
                        <h3
                            id="delete-confirm-title"
                            className="text-lg font-semibold text-slate-800"
                        >
                            Delete Task?
                        </h3>

                        <p
                            id="delete-confirm-description"
                            className="mt-3 text-sm text-slate-500"
                        >
                            Are you sure you want to delete "{task.title}"?
                            This action cannot be undone.
                        </p>

                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => setIsDeleteConfirmOpen(false)}
                                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                onClick={() => onDelete(task.id)}
                                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                            >
                                Delete Task
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default TaskDetailsDrawer;