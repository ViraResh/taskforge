import type { TaskStatus } from "../../types/task.types.ts";

interface TaskCardPreviewProps {
    title: string;
    description: string;
    status: TaskStatus;
}

function TaskCardPreview({
        title,
        description,
        status,
    }: TaskCardPreviewProps) {
    return (
        <div className="flex bg-white rounded-lg shadow-lg border border-slate-200 overflow-hidden">
            <div className="w-8 shrink-0 flex items-center justify-center text-slate-400 border-r border-slate-100">
                <span className="text-xl">⠿</span>
            </div>

            <div className="flex-1 min-w-0 p-4">
                <h3 className="font-medium text-slate-800">
                    {title}
                </h3>

                <p className="text-sm text-slate-500 mt-2">
                    {description}
                </p>

                <div className="mt-4">
                    <span className="text-xs text-slate-500">
                        Status: {status}
                    </span>
                </div>
            </div>
        </div>
    );
}

export default TaskCardPreview;

