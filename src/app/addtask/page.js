"use client";

import { FaFilter } from "react-icons/fa";
import { useState } from "react";
import { useTaskRefresh } from "@/context/Taskcontext";

const Taskform = () => {
  const [task, setTask] = useState("");
  const { triggerRefresh } = useTaskRefresh();
  const SubmitButton = async (e) => {
    e.preventDefault();
    if (!task.trim()) {
      alert("Please enter a task");
      return;
    }
    try {
      const res = await fetch("/api/todos", {
        method: "POST",

        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task }),
      });
      if (res.ok) {
        setTask("");
        triggerRefresh();
      } else {
        alert("something is wrong");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form onSubmit={SubmitButton}>
      <div className="flex justify-center items-center mt-5 mr-6 ml-6">
        <button className="bg-[#CDA47E] text-white px-7 py-5 rounded-md mt-15  mr-2">
          <FaFilter className="" />
        </button>

        <input
          onChange={(e) => setTask(e.target.value)}
          value={task}
          className="bg-[#FBE0B5]  mt-15  w-full  rounded-[15] h-[60px] text-center text-[#B4875D]"
          type="text"
          name="input"
          placeholder="Type in your task"
        />

        <button
          type="submit"
          className="inline-flex items-center justify-center whitespace-nowrap px-7 py-4 mt-15 ml-3  bg-[#CDA47E] hover:bg-[#b98b68] text-[#6d3b17] rounded-lg"
        >
          Add Task
        </button>
      </div>
    </form>
  );
};

export default Taskform;
