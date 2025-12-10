"use client";

import Image from "next/image";
import Link from "next/link";
import { useTaskRefresh } from "@/context/Taskcontext";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import DeleteBtn from "@/components/deletebtn";

const TaskItems = () => {
  const [taskData, setTaskData] = useState([]);
  const { refreshTask } = useTaskRefresh();
  const [isCompleted, setIsCompleted] = useState(false);
  const router = useRouter();
  const fetchData = async () => {
    try {
      const res = await fetch("/api/todos", {
        method: "GET",
        cache: "no-store",
      });

      if (!res.ok) {
        throw new Error("failed to fetch data");
      }
      const data = await res.json();
      setTaskData(data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchData();
  }, [refreshTask]);

  const toggleTask = async (id, isCompleted) => {
    try {
      const res = await fetch(`/api/todos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isCompleted }),
      });
      if (res.ok) {
        fetchData();
      } else {
        alert("something is wrong");
      }
    } catch (error) {
      console.log(error);
    }
  };
  taskData.sort((a, b) => a.isCompleted - b.isCompleted);

  return (
    <>
      {taskData.map((task) => (
        <div
          key={task._id}
          className="flex items-center justify-between bg-[#F9E7C0] rounded-xl px-4 py-6 mb-3  shadow-md shadow-[#AB734B] w-full flex-wrap sm:flex-nowrap overflow-auto"
        >
          <div className="flex items-center space-x-3 flex-1 min-w-0">
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={task.isCompleted}
                onChange={(e) => toggleTask(task._id, e.target.checked)}
                className="peer w-6 h-6 appearance-none rounded-full bg-[#E3B785]
         shadow-[inset_0_2px_4px_#c18c53]
         checked:bg-[#E3B785] checked:border border-[#493a2a]
         checked:shadow-[inset_0_2px_4px_#5a3417]
         transition-all duration-300 cursor-pointer"
              />

              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                className="absolute w-3.5 h-3.5 text-[#3B1E0E] opacity-0 peer-checked:opacity-100 left-1.5 top-1.5 transition-opacity duration-200"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l5 5L20 8"
                />
              </svg>
            </label>

            <span className="text-[#3B2C20] text-base truncate">
              {task.task}
            </span>
          </div>

          <div className="flex items-center space-x-4 mt-2 sm:mt-0">
            <span className="text-[#3B2C20] font-bold text-1xl sm:text-base">
              {task.createdAt.slice(0, 10)}
            </span>
            <Link href={`/Updatedtask/${task._id}`}>
              <Image src="/edit-3.png" width={24} height={24} alt="edit" />
            </Link>

            <DeleteBtn id={task._id} />
          </div>
        </div>
      ))}
    </>
  );
};

export default TaskItems;
