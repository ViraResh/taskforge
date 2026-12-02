import { useState } from 'react';
import { Sparkles, Plus, X } from 'lucide-react';
import type { Task } from '../../types/task.types';

type GeneratedTask = Omit<Task, 'id'>;

interface AIAssistantProps {
    onAddTasks: (tasks: GeneratedTask[]) => void;
}

function AIAssistant({ onAddTasks }: AIAssistantProps) {
    const [prompt, setPrompt] = useState('');
    const [generatedTasks, setGeneratedTasks] = useState<GeneratedTask[]>([]);

    const handleGenerate = () => {
        if (!prompt.trim()) return;

        // Temporary mock data. Later we'll use the OpenAI API.
        const mockTasks: GeneratedTask[] = [
            {
                title: 'Create UI components',
                description: `Build UI components for: ${prompt}`,
                status: 'todo',
                priority: 'high',
                category: 'frontend',
                aiGenerated: true,
            },
            {
                title: 'Implement business logic',
                description: `Implement functionality for: ${prompt}`,
                status: 'todo',
                priority: 'medium',
                category: 'frontend',
                aiGenerated: true,
            },
            {
                title: 'Write tests',
                description: `Test the implementation of: ${prompt}`,
                status: 'todo',
                priority: 'medium',
                category: 'testing',
                aiGenerated: true,
            },
        ];

        setGeneratedTasks(mockTasks);
    };

    const handleRemoveTask = (index: number) => {
        setGeneratedTasks((currentTasks) =>
            currentTasks.filter((_, taskIndex) => taskIndex !== index)
        );
    };

    const handleAddToBoard = () => {
        if (generatedTasks.length === 0) return;

        onAddTasks(generatedTasks);
        setGeneratedTasks([]);
        setPrompt('');
    };

    return (
        <div className="w-full max-w-3xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-slate-800">
                    AI Assistant
                </h1>
                <p className="mt-2 text-slate-500">
                    Describe your feature and generate tasks for your board.
                </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                <label
                    htmlFor="ai-prompt"
                    className="block text-sm font-medium text-slate-700 mb-3"
                >
                    What do you want to build?
                </label>

                <textarea
                    id="ai-prompt"
                    value={prompt}
                    onChange={(event) => setPrompt(event.target.value)}
                    placeholder="Example: Build a user authentication system with login, registration and password reset..."
                    rows={5}
                    className="w-full resize-none rounded-lg border border-slate-300 p-4 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

                <div className="flex justify-end mt-4">
                    <button
                        type="button"
                        onClick={handleGenerate}
                        disabled={!prompt.trim()}
                        className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <Sparkles size={18} />
                        Generate Tasks
                    </button>
                </div>
            </div>

            {generatedTasks.length > 0 && (
                <div className="mt-8">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-semibold text-slate-800">
                            Generated Tasks ({generatedTasks.length})
                        </h2>
                    </div>

                    <div className="space-y-3">
                        {generatedTasks.map((task, index) => (
                            <div
                                key={index}
                                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                            >
                                <div className="flex items-start justify-between gap-4">
                                    <div className="min-w-0">
                                        <h3 className="font-semibold text-slate-800">
                                            {task.title}
                                        </h3>

                                        <p className="mt-2 text-sm text-slate-500">
                                            {task.description}
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => handleRemoveTask(index)}
                                        aria-label={`Remove ${task.title}`}
                                        className="text-slate-400 hover:text-red-500"
                                    >
                                        <X size={18} />
                                    </button>
                                </div>

                                <div className="flex flex-wrap gap-2 mt-4">
                                    <span className="rounded-md bg-amber-100 px-2 py-1 text-xs text-amber-700">
                                        {task.priority}
                                    </span>

                                    <span className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600">
                                        {task.category}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex justify-end mt-6">
                        <button
                            type="button"
                            onClick={handleAddToBoard}
                            className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white hover:bg-blue-700"
                        >
                            <Plus size={18} />
                            Add {generatedTasks.length} Tasks to Board
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default AIAssistant;