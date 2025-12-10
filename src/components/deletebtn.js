"use client";
import Image from "next/image";
import { useTaskRefresh } from "@/context/Taskcontext";

export default function DeleteBtn({ id }) {
  const { triggerRefresh } = useTaskRefresh();
  const handledelete = async () => {
    const confirmed = confirm("Are you sure");
    if (confirmed) {
      const res = await fetch(`/api/todos?id=${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        triggerRefresh();
      }
    }
  };

  return (
    <Image
      className="cursor-pointer"
      src="/delete.png"
      width={24}
      height={24}
      alt="delete"
      onClick={handledelete}
    />
  );
}
