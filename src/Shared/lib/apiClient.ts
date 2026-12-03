import type {
    ApiErrorResponse,
    CreateTaskRequest,
    DeleleteTaskResponse,
    Task,
    UpdateTaskRequest,
} from "../../Shared/models/api";

export class ApiError extends Error {
    readonly status: number;

    constructor(message :string , status: number) {
        super(message);
        this.name = "ApiError";
        this.status = status;
    }
}

function isApiErrorResponse(data:unknown):data is ApiErrorResponse {
    return(
        typeof data === "object" &&
            data !== null &&
            "error" in data &&
            typeof data.error === "string"
    );
}

export async function apiRequest<T>(
    url:string,
    options?:RequestInit
): Promise<T> {
    const response = await fetch(url,{... options,
    headers:{"Content-Type": "application/json", ...options?.headers},});
    const data :unknown = await response.json().catch(() => null);

    if(!response.ok){
        const message = isApiErrorResponse(data)? data.error : `Request failed with status ${response.status}`;
        throw new ApiError(message,response.status);
    }
    return data as T;
}

export const taskApi = {
    getAll(): Promise<Task[]> {
        return apiRequest<Task[]>("/api/tasks");
    },

    create(payload: CreateTaskRequest): Promise<Task> {
        return apiRequest<Task>("/api/tasks", {
            method: "POST",
            body: JSON.stringify(payload),
        });
    },

    update(id: string, payload: UpdateTaskRequest): Promise<Task> {
        return apiRequest<Task>(`/api/tasks/${encodeURIComponent(id)}`, {
            method: "PATCH",
            body: JSON.stringify(payload),
        });
    },

    remove(id: string): Promise<DeleleteTaskResponse> {
        return apiRequest<DeleleteTaskResponse>(
            `/api/tasks/${encodeURIComponent(id)}`,
            { method: "DELETE" }
        );
    },
};