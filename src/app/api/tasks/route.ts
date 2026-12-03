import {NextRequest, NextResponse} from "next/server";
import type {Task} from "../../../Shared/models/taskCard"
import type {ApiErrorResponse, CreateTaskRequest} from "../../../Shared/models/api";
import {taskStore} from "./store"

function isCreateTaskRequest(body:unknown): body is CreateTaskRequest {
    return(
        typeof body === "object" &&
            body !== null &&
            "title" in body &&
            typeof body.title === "string"
    );
}

export async function GET(): Promise<NextResponse<Task[]>>{
    return NextResponse.json(taskStore,{status:200});
}

export async function POST(request:Request):Promise<NextResponse<Task| ApiErrorResponse>> {
    let body:unknown;
    try{
        body = await request.json();

    }
    catch{
        return NextResponse.json(
            {error:"invalid JSON payload."},
            {status:400}
        );
    }

    if(!isCreateTaskRequest(body) || body.title.trim().length === 0){
        return NextResponse.json(
            {error:"A non empty string title is required."},
            {status:400}
        );
    }

    const newTask:Task = {
        id:crypto.randomUUID(),
        title:body.title.trim(),
        priority:"medium",
        isCompleted:false,
        createdAt:new Date().toISOString(),
    };

    taskStore.unshift(newTask);
    return NextResponse.json(newTask,{status:201});
}