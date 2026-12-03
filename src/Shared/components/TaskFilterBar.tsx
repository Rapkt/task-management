"use client";

import type { TaskFilter } from "../models/taskCard";

interface TaskFilterBarProps {
    activeFilter: TaskFilter;
    counts: Record<TaskFilter, number>;
    onFilterChange: (filter: TaskFilter) => void;
}

const FILTER_OPTIONS: { value: TaskFilter; label: string }[] = [
    { value: "all", label: "All" },
    { value: "active", label: "Active" },
    { value: "completed", label: "Completed" },
];

export default function TaskFilterBar({
                                          activeFilter,
                                          counts,
                                          onFilterChange,
                                      }: TaskFilterBarProps) {
    return (
        <div className="flex items-center gap-2">
            {FILTER_OPTIONS.map(({ value, label }) => {
                const isActive = activeFilter === value;
                return (
                    <button
                        key={value}
                        type="button"
                        onClick={() => onFilterChange(value)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium transition cursor-pointer ${
                            isActive
                                ? "bg-blue-600 text-white"
                                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        }`}
                    >
                        {label} ({counts[value]})
                    </button>
                );
            })}
        </div>
    );
}