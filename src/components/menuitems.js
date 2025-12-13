"use client";

import { useRouter } from "next/navigation";

const MenuItems = () => {
  const router = useRouter();
  return (
    <div className=" md:hidden bg-[#E8BE97]  w-40 h-50 absolute rounded-2xl z-10 ml-5  ">
      <button
        className=" cursor-pointer w-full text-left px-5 py-2 mt-4 rounded hover:bg-[#d6a97a] "
        onClick={() => router.push("/Completed")}
      >
        Completed
      </button>

      <button className=" cursor-pointer w-full text-left px-5 py-2 rounded hover:bg-[#d6a97a]">
        Sign Out
      </button>
    </div>
  );
};

export default MenuItems;
