import type {Task,UpdateTaskInput} from "./taskCard";

export type AsyncState<T> =
    | {status: "loading"}
    | {status: "success"; data: T}
    | {status: "error"; message: string};

export interface CreateTaskRequest{
    title: string;
}

export type UpdateTaskRequest = UpdateTaskInput;

export interface DeleleteTaskResponse{
    deletedId: string;
}

export interface ApiErrorResponse{
    error: string;
}

export type {Task};