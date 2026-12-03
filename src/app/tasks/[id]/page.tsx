"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { useTasks } from "../../../Shared/context/TaskContext";
import {
    isTaskPriority,
    type Task,
    type TaskPriority,
    type UpdateTaskInput,
} from "../../../Shared/models/taskCard";

interface TaskDetailFormProps {
    task: Task;
    onUpdate: (id: string, updates: UpdateTaskInput) => void;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

function TaskDetailForm({
                            task,
                            onUpdate,
                            onToggle,
                            onDelete,
                        }: TaskDetailFormProps) {
    const [title, setTitle] = useState(task.title);
    const [description, setDescription] = useState(task.description ?? "");
    const [priority, setPriority] = useState<TaskPriority>(task.priority);
    const [dueDate, setDueDate] = useState(task.dueDate ?? "");
    const [saved, setSaved] = useState(false);

    const handlePriorityChange = (e: ChangeEvent<HTMLSelectElement>): void => {
        const value = e.target.value;
        if (isTaskPriority(value)) {
            setPriority(value);
        }
    };

    const handleSave = (e: FormEvent<HTMLFormElement>): void => {
        e.preventDefault();
        if (!title.trim()) return;

        onUpdate(task.id, {
            title: title.trim(),
            description: description.trim() || undefined,
            priority,
            dueDate: dueDate || undefined,
        });
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    return (
        <section className="max-w-2xl mx-auto px-6 py-10 space-y-6">
            <div className="flex items-center justify-between">
                <Link
                    href="/"
                    className="text-sm font-medium text-blue-600 hover:underline"
                >
                    ← Back to all tasks
                </Link>
                <span className="text-xs text-slate-400">
          Created {new Date(task.createdAt).toLocaleDateString()}
        </span>
            </div>

            <form
                onSubmit={handleSave}
                className="p-6 rounded-xl border border-slate-200 bg-white shadow-sm space-y-5"
            >
                <div className="flex items-center justify-between gap-4">
                    <h1 className="text-xl font-bold text-slate-900">Task Details</h1>
                    <button
                        type="button"
                        onClick={() => onToggle(task.id)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition ${
                            task.isCompleted
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-slate-100 text-slate-700"
                        }`}
                    >
                        {task.isCompleted ? "Completed" : "In Progress"}
                    </button>
                </div>

                <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-slate-700">
                        Title
                    </label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div className="space-y-1.5">
                    <label className="block text-sm font-medium text-slate-700">
                        Description (optional)
                    </label>
                    <textarea
                        rows={3}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Add extra notes for this task..."
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-slate-700">
                            Priority
                        </label>
                        <select
                            value={priority}
                            onChange={handlePriorityChange}
                            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </select>
                    </div>

                    <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-slate-700">
                            Due Date (optional)
                        </label>
                        <input
                            type="date"
                            value={dueDate}
                            onChange={(e) => setDueDate(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    <button
                        type="button"
                        onClick={() => onDelete(task.id)}
                        className="px-4 py-2 text-sm font-medium text-red-600 rounded-lg hover:bg-red-50 transition cursor-pointer"
                    >
                        Delete Task
                    </button>

                    <div className="flex items-center gap-3">
                        {saved && (
                            <span className="text-sm font-medium text-emerald-600">
                Saved!
              </span>
                        )}
                        <button
                            type="submit"
                            className="px-5 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition cursor-pointer"
                        >
                            Save Changes
                        </button>
                    </div>
                </div>
            </form>
        </section>
    );
}

export default function TaskDetailPage() {
    const params = useParams<{ id: string }>();
    const router = useRouter();
    const { getTaskById, updateTask, toggleTask, deleteTask } = useTasks();

    const task = getTaskById(params.id);

    if (!task) {
        return (
            <section className="max-w-2xl mx-auto px-6 py-16 text-center space-y-4">
                <h1 className="text-2xl font-bold text-slate-900">Task not found</h1>
                <p className="text-slate-600">
                    This task may have been deleted or the URL ID is invalid.
                </p>
                <Link
                    href="/"
                    className="inline-block px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition"
                >
                    Back to Tasks
                </Link>
            </section>
        );
    }

    const handleDelete = (id: string): void => {
        deleteTask(id);
        router.push("/");
    };

    return (
        <TaskDetailForm
            key={task.id}
            task={task}
            onUpdate={updateTask}
            onToggle={toggleTask}
            onDelete={handleDelete}
        />
    );
}