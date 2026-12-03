"use client";

import Link from "next/link";
import type { TaskCardProps, TaskPriority } from "../models/taskCard";

const PRIORITY_STYLES: Record<TaskPriority, string> = {
    low: "bg-emerald-100 text-emerald-700",
    medium: "bg-amber-100 text-amber-700",
    high: "bg-rose-100 text-rose-700",
};

export default function TaskCard({ task, onToggle, onDelete }: TaskCardProps) {
    return (
        <article className="flex items-start justify-between gap-4 p-4 rounded-xl border border-slate-200 bg-white shadow-sm hover:border-slate-300 transition">
            <div className="flex items-start gap-3">
                <input
                    type="checkbox"
                    checked={task.isCompleted}
                    onChange={() => onToggle(task.id)}
                    aria-label={`Toggle ${task.title}`}
                    className="mt-1 h-4 w-4 cursor-pointer rounded border-slate-300 accent-blue-600"
                />

                <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                        <Link
                            href={`/tasks/${task.id}`}
                            className={`font-semibold hover:text-blue-600 transition ${
                                task.isCompleted ? "line-through text-slate-400" : "text-slate-900"
                            }`}
                        >
                            {task.title}
                        </Link>
                        <span
                            className={`px-2 py-0.5 text-xs font-medium rounded-full capitalize ${PRIORITY_STYLES[task.priority]}`}
                        >
              {task.priority}
            </span>
                    </div>

                    {task.description && (
                        <p className="text-sm text-slate-600">{task.description}</p>
                    )}
                </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
                <Link
                    href={`/tasks/${task.id}`}
                    className="px-2.5 py-1 text-xs font-medium text-blue-600 rounded-md hover:bg-blue-50 transition"
                >
                    Details
                </Link>
                <button
                    type="button"
                    onClick={() => onDelete(task.id)}
                    className="px-2.5 py-1 text-xs font-medium text-red-600 rounded-md hover:bg-red-50 transition cursor-pointer"
                >
                    Delete
                </button>
            </div>
        </article>
    );
}