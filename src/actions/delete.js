"use server";

import connectDB from "@/config/database";
import TaskItem from "@/app/model/taskItems";
import { revalidatePath } from "next/cache";

// const deleteTasks = async (id) => {
//   connectDB();

//   const deletedtask = await TaskItem.findByIdAndDelete(id);
//   if (!deletedtask) {
//     console.error("Task not found");
//   }

//   revalidatePath("/");
// };

export default deleteTasks;
