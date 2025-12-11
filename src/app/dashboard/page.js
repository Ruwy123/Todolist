"use client";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import TaskInputButton from "../taskInput/page";
import TaskItems from "../taskitem/page";
import MenuItems from "@/components/menuitems";

const TodoPage = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="grid grid-cols-1 md:grid-cols-[20%_80%] h-screen ">
      <div className="hidden md:block bg-[#E8BE97] ">
        <MenuItems />
      </div>
      <div className="bg-[#FDF1E0] ">
        <h1 className="text-center text-[#8F4E20] text-3xl mt-7">
          Ruweidas Todo List
        </h1>
        <div>
          {open ? (
            <FaTimes
              className="md:hidden text-[#8F4E20] text-3xl ml-7  duration-300 ease-in-out"
              onClick={() => setOpen(!open)}
            />
          ) : (
            <FaBars
              className="md:hidden text-[#8F4E20] text-3xl ml-7  duration-300 ease-in-out"
              onClick={() => setOpen(!open)}
            />
          )}
          {open && <MenuItems />}
        </div>

        <h2 className="text-center text-[#8F4E20] text-3xl mt-7">Your Tasks</h2>
        <div className="bg-[#E8BE97] max-w-6xl lg:mx-auto overflow-y-auto  rounded-[20]  px-9 py-9 sm:mr-6 ml-6">
          <TaskItems />
        </div>
      </div>
    </div>
  );
};

export default TodoPage;
