import { useLayoutEffect, useRef, useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';

import Column from '../Column/Column';
import TaskCardPreview from '../TaskCard/TaskCardPreview';
import type { Task, TaskStatus } from '../../types/task.types';
import TaskDetailsDrawer from '../TaskDetailsDrawer/TaskDetailsDrawer';

import BoardFilters from '../BoardFilters/BoardFilters';
import { useTaskFilters } from '../../hooks/useTaskFilters';

import {
    DndContext,
    DragOverlay,
    type DragEndEvent,
    type DragStartEvent,
} from '@dnd-kit/core';

import { gsap } from 'gsap';
import { Flip } from 'gsap/Flip';

import AddTaskForm, {
    type NewTaskData,
} from '../AddTaskForm/AddTaskForm';

import { Plus, X } from 'lucide-react';

gsap.registerPlugin(Flip);

interface BoardProps {
    tasks: Task[];
    setTasks: Dispatch<SetStateAction<Task[]>>;
}

function Board({ tasks, setTasks }: BoardProps) {
    const { filters, setFilters, filteredTasks } =
        useTaskFilters(tasks);
    const [isDragging, setIsDragging] = useState(false);
    const [activeTask, setActiveTask] = useState<Task | null>(null);

    const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);

    const boardRef = useRef<HTMLDivElement>(null);
    const flipState = useRef<Flip.FlipState | null>(null);

    const [selectedTaskId, setSelectedTaskId] = useState<number | null>(null);

    const selectedTask =
        tasks.find((task) => task.id === selectedTaskId) ?? null;

    const handleSaveTask = (updatedTask: Task) => {
        capturePositions();

        setTasks((currentTasks) =>
            currentTasks.map((task) =>
                task.id === updatedTask.id ? updatedTask : task
            )
        );

        setSelectedTaskId(null);
    };

    const handleDeleteTask = (taskId: number) => {
        setTasks((currentTasks) =>
            currentTasks.filter((task) => task.id !== taskId)
        );

        setSelectedTaskId(null);
    };

    const capturePositions = () => {
        if (!boardRef.current) return;

        flipState.current = Flip.getState(
            boardRef.current.querySelectorAll('[data-flip-id]')
        );
    };

    const handleStatusChange = (
        taskId: number,
        newStatus: TaskStatus
    ) => {
        capturePositions();

        setTasks((currentTasks) =>
            currentTasks.map((task) =>
                task.id === taskId
                    ? { ...task, status: newStatus }
                    : task
            )
        );
    };

    useLayoutEffect(() => {
        if (!flipState.current) return;

        const state = flipState.current;
        flipState.current = null;

        Flip.from(state, {
            duration: 0.5,
            ease: 'power2.inOut',
        });
    }, [tasks]);

    const handleDragStart = (event: DragStartEvent) => {
        capturePositions();
        setIsDragging(true);

        const task = tasks.find(
            (task) => task.id === Number(event.active.id)
        );

        setActiveTask(task ?? null);
    };

    const handleDragEnd = (event: DragEndEvent) => {
        setIsDragging(false);
        setActiveTask(null);

        const { active, over } = event;

        if (!over) {
            flipState.current = null;
            return;
        }

        const taskId = Number(active.id);
        const newStatus = over.id as TaskStatus;

        const validStatuses: TaskStatus[] = [
            'todo',
            'inProgress',
            'done',
        ];

        if (!validStatuses.includes(newStatus)) {
            flipState.current = null;
            return;
        }

        const currentTask = tasks.find(
            (task) => task.id === taskId
        );

        if (!currentTask || currentTask.status === newStatus) {
            flipState.current = null;
            return;
        }

        setTasks((currentTasks) =>
            currentTasks.map((task) =>
                task.id === taskId
                    ? { ...task, status: newStatus }
                    : task
            )
        );
    };

    const handleDragCancel = () => {
        flipState.current = null;
        setActiveTask(null);
        setIsDragging(false);
    };

    const handleAddTask = (newTask: NewTaskData) => {
        const task: Task = {
            ...newTask,
            id: Date.now(),
            aiGenerated: false,
        };

        setTasks((currentTasks) => [...currentTasks, task]);
        setIsAddTaskOpen(false);
    };

    return (
        <div className="w-full">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold text-slate-800">
                    My Board
                </h1>

                <button
                    type="button"
                    onClick={() => setIsAddTaskOpen(true)}
                    className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
                >
                    <Plus size={18} />
                    Add Task
                </button>
            </div>

            <BoardFilters
                filters={filters}
                onChange={setFilters}
            />
            <DndContext
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
                onDragCancel={handleDragCancel}
            >
                <div
                    ref={boardRef}
                    className="flex w-full gap-6 items-stretch"
                >
                    <Column
                        title="To Do"
                        status="todo"
                        tasks={filteredTasks.filter(
                            (task) => task.status === 'todo'
                        )}
                        onStatusChange={handleStatusChange}
                        onTaskClick={(task) => setSelectedTaskId(task.id)}
                        isDragging={isDragging}
                    />

                    <Column
                        title="In Progress"
                        status="inProgress"
                        tasks={filteredTasks.filter(
                            (task) => task.status === 'inProgress'
                        )}
                        onStatusChange={handleStatusChange}
                        onTaskClick={(task) => setSelectedTaskId(task.id)}
                        isDragging={isDragging}
                    />

                    <Column
                        title="Done"
                        status="done"
                        tasks={filteredTasks.filter(
                            (task) => task.status === 'done'
                        )}
                        onStatusChange={handleStatusChange}
                        onTaskClick={(task) => setSelectedTaskId(task.id)}
                        isDragging={isDragging}
                    />
                    {isAddTaskOpen && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                            <div
                                role="dialog"
                                aria-modal="true"
                                aria-labelledby="add-task-title"
                                className="bg-white rounded-xl shadow-xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto"
                            >
                                <div className="flex items-center justify-between mb-6">
                                    <h2
                                        id="add-task-title"
                                        className="text-xl font-semibold"
                                    >
                                        Add New Task
                                    </h2>

                                    <button
                                        type="button"
                                        onClick={() => setIsAddTaskOpen(false)}
                                        aria-label="Close dialog"
                                        className="text-slate-400 hover:text-slate-600 cursor-pointer"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>

                                <AddTaskForm
                                    onAddTask={handleAddTask}
                                    onCancel={() => setIsAddTaskOpen(false)}
                                />
                            </div>
                        </div>
                    )}
                </div>

                <DragOverlay>
                    {activeTask && (
                        <TaskCardPreview
                            title={activeTask.title}
                            description={activeTask.description}
                            status={activeTask.status}
                        />
                    )}
                </DragOverlay>
            </DndContext>
            {selectedTask && (
                <TaskDetailsDrawer
                    key={selectedTask.id}
                    task={selectedTask}
                    onClose={() => setSelectedTaskId(null)}
                    onSave={handleSaveTask}
                    onDelete={handleDeleteTask}
                />
            )}
        </div>
    );
}

export default Board;