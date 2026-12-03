"use client";

import{
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
} from 'react';

import type {Task,UpdateTaskInput} from "../models/taskCard";
import type {AsyncState} from "../models/api";
import {taskApi} from "../lib/apiClient";

interface TaskContextValue {
    tasks: Task[];
    isLoading: boolean;
    error: string | null;
    addTask: (title: string) => Promise<void>;
    toggleTask: (id: string) => Promise<void>;
    updateTask: (id: string, updates: UpdateTaskInput) => Promise<void>;
    deleteTask: (id: string) => Promise<void>;
    getTaskById: (id: string) => Task | undefined;
    clearError: () => void;
}

const TaskContext = createContext<TaskContextValue|null>(null)
function getErrorMessage(err: unknown): string {
    if (err instanceof Error) return err.message;
    return "An unexpected error occurred.";
}
export function TaskProvider({ children }: {children: ReactNode}) {
    const [state, setState] = useState<AsyncState<Task[]>>({status:"loading"});
    const [actionError, setActionError] = useState<string|null>(null);

    useEffect(() => {
        let cancelled = false;
        async function loadTasks(): Promise<void>{
            try{
                const data = await taskApi.getAll();
                if(!cancelled){
                    setState({status:"success" , data});
                }
            }
            catch(err:unknown){
                if(!cancelled){
                    setState({status:"error",message:getErrorMessage(err)});
                }
            }
        }

        void loadTasks();
        return () => {
            cancelled = true;
        };
    }, []);

    const tasks = state.status === "success" ? state.data : [];
    const isLoading = state.status === "loading";
    const error = state.status === "error" ? state.message : actionError;

    const addTask = async (title: string): Promise<void> => {
        setActionError(null);
        try {
            const created = await taskApi.create({ title });
            setState((prev) => ({
                status: "success",
                data: prev.status === "success" ? [created, ...prev.data] : [created],
            }));
        } catch (err: unknown) {
            setActionError(getErrorMessage(err));
        }
    };

    const toggleTask = async (id: string): Promise<void> => {
        const existing = tasks.find((t) => t.id === id);
        if (!existing) return;

        setActionError(null);
        try {
            const updated = await taskApi.update(id, {
                isCompleted: !existing.isCompleted,
            });
            setState((prev) =>
                prev.status === "success"
                    ? {
                        status: "success",
                        data: prev.data.map((t) => (t.id === id ? updated : t)),
                    }
                    : prev
            );
        } catch (err: unknown) {
            setActionError(getErrorMessage(err));
        }
    };

    const updateTask = async (
        id: string,
        updates: UpdateTaskInput
    ): Promise<void> => {
        setActionError(null);
        try {
            const updated = await taskApi.update(id, updates);
            setState((prev) =>
                prev.status === "success"
                    ? {
                        status: "success",
                        data: prev.data.map((t) => (t.id === id ? updated : t)),
                    }
                    : prev
            );
        } catch (err: unknown) {
            setActionError(getErrorMessage(err));
        }
    };

    const deleteTask = async (id: string): Promise<void> => {
        setActionError(null);
        try {
            const { deletedId } = await taskApi.remove(id);
            setState((prev) =>
                prev.status === "success"
                    ? {
                        status: "success",
                        data: prev.data.filter((t) => t.id !== deletedId),
                    }
                    : prev
            );
        } catch (err: unknown) {
            setActionError(getErrorMessage(err));
        }
    };

    const getTaskById = (id: string): Task | undefined => {
        return tasks.find((t) => t.id === id);
    };

    const clearError = (): void => setActionError(null);

    return (
        <TaskContext.Provider
            value={{
                tasks,
                isLoading,
                error,
                addTask,
                toggleTask,
                updateTask,
                deleteTask,
                getTaskById,
                clearError,
            }}
        >
            {children}
        </TaskContext.Provider>
    );
}

export function useTasks(): TaskContextValue {
    const context = useContext(TaskContext);
    if (!context) {
        throw new Error("useTasks must be used inside a TaskProvider");
    }
    return context;
}