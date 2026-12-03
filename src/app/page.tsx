"use client";

import { useState } from "react";
import { filtertasks, type TaskFilter } from "../Shared/models/taskCard";
import { useTasks } from "../Shared/context/TaskContext";
import Hero from "../Features/Hero/components/Hero";
import TaskCard from "../Shared/components/taskCard";
import TaskFilterBar from "../Shared/components/TaskFilterBar";

export default function Home() {
    const { tasks, isLoading, error, clearError, addTask, toggleTask, deleteTask } =
        useTasks();
    const [filter, setFilter] = useState<TaskFilter>("all");

    const visibleTasks = filtertasks(tasks, filter);

    const activeCount = tasks.filter((t) => !t.isCompleted).length;
    const counts: Record<TaskFilter, number> = {
        all: tasks.length,
        active: activeCount,
        completed: tasks.length - activeCount,
    };

    return (
        <main className="min-h-screen bg-white">
            <Hero onQuickAdd={addTask} />

            <section className="max-w-3xl mx-auto px-6 py-10 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <h2 className="text-lg font-semibold text-slate-900">
                        Your Tasks ({visibleTasks.length})
                    </h2>

                    <TaskFilterBar
                        activeFilter={filter}
                        counts={counts}
                        onFilterChange={setFilter}
                    />
                </div>

                {error && (
                    <div
                        role="alert"
                        className="flex items-center justify-between p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700"
                    >
                        <span>{error}</span>
                        <button
                            type="button"
                            onClick={clearError}
                            className="font-medium underline cursor-pointer"
                        >
                            Dismiss
                        </button>
                    </div>
                )}

                {isLoading ? (
                    <p className="text-center text-sm text-slate-500 py-10">
                        Loading tasks...
                    </p>
                ) : tasks.length === 0 ? (
                    <p className="text-center text-sm text-slate-500 py-10 border border-dashed border-slate-200 rounded-xl">
                        No tasks yet. Add one above to get started.
                    </p>
                ) : visibleTasks.length === 0 ? (
                    <p className="text-center text-sm text-slate-500 py-10 border border-dashed border-slate-200 rounded-xl">
                        No {filter} tasks found.
                    </p>
                ) : (
                    <div className="space-y-3">
                        {visibleTasks.map((t) => (
                            <TaskCard
                                key={t.id}
                                task={t}
                                onToggle={toggleTask}
                                onDelete={deleteTask}
                            />
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}