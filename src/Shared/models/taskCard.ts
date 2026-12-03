export type TaskPriority = "low" | "medium" | "high";
export type TaskFilter = "all" | "active" | "completed";

export interface Task{
    id:string;
    title:string;
    description?:string;
    priority:TaskPriority;
    dueDate?:string;
    isCompleted:boolean;
    createdAt:string;
}
export type UpdateTaskInput = Partial<
    Pick<Task,"title"|"description"|"priority"|"dueDate"|"isCompleted">
>;

export interface TaskCardProps{
    task:Task;
    onToggle:(id:string) => void;
    onDelete:(id:string) => void;
}

export function isTaskPriority(value:string): value is TaskPriority {
    return value === "low" || value === "medium" || value === "high";
}

export function filtertasks(task:Task[],filter:TaskFilter): Task[]{
    switch(filter) {
        case "all":
            return task;
        case "active":
            return task.filter((task) => !task.isCompleted);
        case "completed":
            return task.filter((task) => task.isCompleted);
        default:
        {
            const _exhaustive: never = filter;
            return _exhaustive;
        }
    }
}