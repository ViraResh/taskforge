import { useState, type FormEvent } from 'react';
import type {
    TaskStatus,
    TaskPriority,
    TaskCategory,
} from '../../types/task.types';

export interface NewTaskData {
    title: string;
    description: string;
    status: TaskStatus;
    priority: TaskPriority;
    category: TaskCategory;
}

interface AddTaskFormProps {
    onAddTask: (task: NewTaskData) => void;
    onCancel: () => void;
}

function AddTaskForm({ onAddTask, onCancel }: AddTaskFormProps) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState<TaskStatus>('todo');
    const [priority, setPriority] = useState<TaskPriority>('medium');
    const [category, setCategory] = useState<TaskCategory>('frontend');

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!title.trim()) return;

        onAddTask({
            title: title.trim(),
            description: description.trim(),
            status,
            priority,
            category,
        });
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4"
        >
            <div>
                <label className="block text-sm font-medium mb-1">
                    Title
                </label>
                <input
                    type="text"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    placeholder="Enter task title"
                    required
                    className="w-full border border-slate-200 rounded-md p-2"
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">
                    Description
                </label>
                <textarea
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    placeholder="Enter task description"
                    rows={3}
                    className="w-full border border-slate-200 rounded-md p-2"
                />
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">
                    Status
                </label>
                <select
                    value={status}
                    onChange={(event) =>
                        setStatus(event.target.value as TaskStatus)
                    }
                    className="w-full border border-slate-200 rounded-md p-2"
                >
                    <option value="todo">To Do</option>
                    <option value="inProgress">In Progress</option>
                    <option value="done">Done</option>
                </select>
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">
                    Priority
                </label>
                <select
                    value={priority}
                    onChange={(event) =>
                        setPriority(event.target.value as TaskPriority)
                    }
                    className="w-full border border-slate-200 rounded-md p-2"
                >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>
            </div>

            <div>
                <label className="block text-sm font-medium mb-1">
                    Category
                </label>
                <select
                    value={category}
                    onChange={(event) =>
                        setCategory(event.target.value as TaskCategory)
                    }
                    className="w-full border border-slate-200 rounded-md p-2"
                >
                    <option value="frontend">Frontend</option>
                    <option value="backend">Backend</option>
                    <option value="testing">Testing</option>
                    <option value="other">Other</option>
                </select>
            </div>

            <div className="flex justify-end gap-3 mt-2">
                <button
                    type="button"
                    onClick={onCancel}
                    className="px-4 py-2 border border-slate-200 rounded-md hover:bg-slate-50 cursor-pointer"
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 cursor-pointer"
                >
                    Add Task
                </button>
            </div>
        </form>
    );
}

export default AddTaskForm;