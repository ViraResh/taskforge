import type { Task } from './types/task.types';
import { useState } from 'react';
import Board from './components/Board/Board';
import Sidebar, { type Page } from './components/Sidebar/Sidebar';
import AIAssistant from './components/AIAssistant/AIAssistant';
import { useTasks } from './hooks/useTasks';

function App() {
    const [activePage, setActivePage] = useState<Page>('board');

    const { tasks, setTasks } = useTasks();

    const handleAddGeneratedTasks = (
        generatedTasks: Omit<Task, 'id'>[]
    ) => {
        setTasks((currentTasks) => {
            const nextId = Math.max(
                0,
                ...currentTasks.map((task) => task.id)
            );

            const newTasks: Task[] = generatedTasks.map((task, index) => ({
                ...task,
                id: nextId + index + 1,
                aiGenerated: true,
            }));

            return [...currentTasks, ...newTasks];
        });

        setActivePage('board');
    };

    return (
        <div className="flex min-h-screen bg-slate-100">
            <Sidebar
                activePage={activePage}
                onPageChange={setActivePage}
            />

            <main className="flex-1 min-w-0 p-8">
                <div className="max-w-7xl mx-auto">
                    {activePage === 'board' && (
                        <Board
                            tasks={tasks}
                            setTasks={setTasks}
                        />
                    )}

                    {activePage === 'ai' && (
                        <AIAssistant onAddTasks={handleAddGeneratedTasks} />
                    )}

                    {activePage === 'settings' && (
                        <div>
                            <h1 className="text-3xl font-bold text-slate-800">
                                Settings
                            </h1>
                            <p className="text-slate-500 mt-3">
                                Workspace settings will be available here.
                            </p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}

export default App;