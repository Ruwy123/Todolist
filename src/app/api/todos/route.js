//post todo api
import connectDB from "@/config/database";

import { NextResponse } from "next/server";
import { getSessionUser } from "@/utils/getSessionUser";

import TaskItem from "@/app/model/taskItems";

export const POST = async (req) => {
  const { task } = await req.json();
  await connectDB();
  const sessionUser = await getSessionUser();
  if (!sessionUser || !sessionUser.userId) {
    throw new Error("Id is required");
  }
  const { userId } = sessionUser;

  await TaskItem.create({ task, isCompleted: false, userId });
  return NextResponse.json(
    { message: "task added successfully" },
    { status: 201 }
  );
};
export const GET = async () => {
  await connectDB();
  const sessionUser = await getSessionUser();
  if (!sessionUser || !sessionUser.userId) {
    throw new Error("Id is required");
  }
  const { userId } = sessionUser;

  const taskitems = await TaskItem.find({ userId });
  return NextResponse.json(taskitems);
};

export const DELETE = async (req) => {
  await connectDB();
  const id = req.nextUrl.searchParams.get("id");
  const deletedtask = await TaskItem.findByIdAndDelete(id);
  if (!deletedtask) {
    console.error("Task not found");
  }
  return NextResponse.json({ message: "task deleted " }, { status: 200 });
};
