import TaskItem from "@/app/model/taskItems";
import connectDB from "@/config/database";

const Completed = async () => {
  await connectDB();

  const taskitems = await TaskItem.find({ isCompleted: true }).lean();

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold m-4 text-center text-[#8F4E20] ">
        Completed tasks
      </h1>
      <div>
        {taskitems.map((task) => {
          return (
            <div
              key={task._id}
              className="bg-[#E8BE97] h-40 w-[90%] mt-10 rounded-3xl "
            >
              <div className="flex justify-start items-start p-3 pt-6  text-[#8F4E20]">
                <div>
                  {task.task && <p className="text-2xl mt-1">{task.task}</p>}
                  <p className="text-1xl mt-2 text-gray-500 ">
                    {task.updatedAt
                      ? new Date(task.updatedAt).toLocaleString()
                      : task.createdAt
                      ? new Date(task.createdAt).toLocaleString()
                      : ""}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default Completed;
