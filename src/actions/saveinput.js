// "use server";
// import connectDB from "@/config/database";
// import TaskItem from "@/app/model/taskItems";
// import { revalidatePath } from "next/cache";
// import { getSessionUser } from "@/utils/getSessionUser";

// const SaveInput = async (formData) => {
//   await connectDB();
//   const sessionUser = await getSessionUser();
//   if (!sessionUser || !sessionUser.userId) {
//     throw new Error("Id is required");
//   }
//   const { userId } = sessionUser;
//   const input = formData.get("input");
//   if (!input) {
//     return;
//   }

//   await TaskItem.create({ task: input, isCompleted: false, userId });
//   revalidatePath("/dashboard");
//   return { success: true };
// };

// export default SaveInput;
