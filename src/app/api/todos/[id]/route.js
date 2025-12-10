import connectDB from "@/config/database";
import TaskItem from "@/app/model/taskItems";
import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

export async function PUT(req, { params }) {
  await connectDB();

  const { id } = await params;
  if (!id || id.length !== 24) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }
  const body = await req.json();

  const updatedTask = await TaskItem.findByIdAndUpdate(id, body, { new: true });
  return Response.json(updatedTask);
}

export async function GET(req, { params }) {
  const { id } = await params;
  await connectDB();

  if (!id || id.length !== 24) {
    return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  }

  try {
    const taskDoc = await TaskItem.findById(id);
    if (!taskDoc) {
      return NextResponse.json({ error: "Task not found" }, { status: 404 });
    }

    return NextResponse.json({ task: taskDoc.task });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
