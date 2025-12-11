//import TaskItem from "@/app/model/taskItems";
//import connectDB from "@/config/database";

const Completed = async () => {
  //await connectDB();

  //  const taskitems = await TaskItem.find({ isCompleted: true }).lean();
  return <div className="bg-[#E8BE97] h-40 m-5 p-20">joo</div>;

  //   <div className="p-6">
  //     <h1 className="text-3xl font-bold m-4 text-center text-[#8F4E20] ">
  //       Completed tasks
  //     </h1>

  //     <div className=" w-50">
  //       {taskitems.map((task) => {
  //         return (
  //           <div
  //             key={task._id}
  //             className="bg-[#E8BE97] rounded-lg shadow-md p-4 flex items-center m-6 "
  //           >
  //             <div className="flex justify-between items-start mt-4">
  //               <div>
  //                 <h2 className="font-medium ">{task.title || "Untitled"}</h2>
  //                 {task.task && <p className="text-sm mt-1">{task.task}</p>}
  //                 <p className="text-xs mt-2 text-gray-500">
  //                   {task.updatedAt
  //                     ? new Date(task.updatedAt).toLocaleString()
  //                     : task.createdAt
  //                     ? new Date(task.createdAt).toLocaleString()
  //                     : ""}
  //                 </p>
  //               </div>
  //             </div>
  //           </div>
  //         );
  //       })}
  //     </div>
  //   </div>
};
export default Completed;
