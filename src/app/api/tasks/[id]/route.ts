import { NextResponse } from "next/server";
import {
    isTaskPriority,
    type Task,
    type UpdateTaskInput,
} from "../../../../Shared/models/taskCard";
import type {
    ApiErrorResponse,
    DeleleteTaskResponse,
} from "../../../../Shared/models/api";
import { taskStore } from "../store";

interface RouteContext {
    params: Promise<{ id: string }>;
}

function parseUpdateBody(body: unknown): UpdateTaskInput | null {
    if (typeof body !== "object" || body === null) return null;

    const record = body as Record<string, unknown>;
    const updates: UpdateTaskInput = {};

    if ("title" in record) {
        if (typeof record.title !== "string" || !record.title.trim()) return null;
        updates.title = record.title.trim();
    }
    if ("description" in record) {
        if (record.description !== undefined && typeof record.description !== "string") {
            return null;
        }
        updates.description = record.description;
    }
    if ("priority" in record) {
        if (typeof record.priority !== "string" || !isTaskPriority(record.priority)) {
            return null;
        }
        updates.priority = record.priority;
    }
    if ("dueDate" in record) {
        if (record.dueDate !== undefined && typeof record.dueDate !== "string") {
            return null;
        }
        updates.dueDate = record.dueDate;
    }
    if ("isCompleted" in record) {
        if (typeof record.isCompleted !== "boolean") return null;
        updates.isCompleted = record.isCompleted;
    }

    return updates;
}

export async function GET(
    _request: Request,
    context: RouteContext
): Promise<NextResponse<Task | ApiErrorResponse>> {
    const { id } = await context.params;
    const task = taskStore.find((t) => t.id === id);

    if (!task) {
        return NextResponse.json({ error: "Task not found." }, { status: 404 });
    }

    return NextResponse.json(task, { status: 200 });
}

export async function PATCH(
    request: Request,
    context: RouteContext
): Promise<NextResponse<Task | ApiErrorResponse>> {
    const { id } = await context.params;
    const index = taskStore.findIndex((t) => t.id === id);

    if (index === -1) {
        return NextResponse.json({ error: "Task not found." }, { status: 404 });
    }

    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
    }

    const updates = parseUpdateBody(body);
    if (!updates) {
        return NextResponse.json(
            { error: "Invalid task update fields." },
            { status: 400 }
        );
    }

    const updatedTask: Task = { ...taskStore[index], ...updates };
    taskStore[index] = updatedTask;

    return NextResponse.json(updatedTask, { status: 200 });
}

export async function DELETE(
    _request: Request,
    context: RouteContext
): Promise<NextResponse<DeleleteTaskResponse | ApiErrorResponse>> {
    const { id } = await context.params;
    const index = taskStore.findIndex((t) => t.id === id);

    if (index === -1) {
        return NextResponse.json({ error: "Task not found." }, { status: 404 });
    }

    taskStore.splice(index, 1);
    return NextResponse.json({ deletedId: id }, { status: 200 });
}