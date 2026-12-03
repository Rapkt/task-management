import {Task} from "../../../Shared/models/taskCard";

const intialtasks:Task[] = [
    {
        id: "seed-1",
        title: "example1",
        description: "",
        priority: "high",
        isCompleted: false,
        createdAt: new Date().toISOString(),
    },
    {
        id: "seed-2",
        title: "exmaple2",
        description:"",
        priority: "medium",
        isCompleted: true,
        createdAt: new Date().toISOString(),
    },
];

const globalForTasks = globalThis as typeof globalThis & {
    __taskStore?:Task[];
}

export const taskStore: Task[]= globalForTasks.__taskStore ?? (globalForTasks.__taskStore = [... intialtasks]);