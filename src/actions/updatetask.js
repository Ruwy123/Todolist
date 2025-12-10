"use server";
import connectDB from "@/config/database";
import { revalidatePath } from "next/cache";

const UpdateTask = async (id, formData) => {
  connectDB();
  taskdata = {
    task: formData.get("task"),
  };
  const updatedTask = await findByIdAndUpdate(id, taskdata);
  return NextResponse.json(updatedTask);
};

export default UpdateTask;
