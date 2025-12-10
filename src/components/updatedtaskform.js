"use client";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
const UpdateForm = () => {
  const [newTask, setNewTask] = useState("");
  const router = useRouter();
  const params = useParams();
  const id = params?.id;

  useEffect(() => {
    const getTopicById = async () => {
      try {
        const res = await fetch(`/api/todos/${id}`, {
          method: "GET",
          cache: "no-store",
        });
        if (res.ok) {
          const data = await res.json();
          setNewTask(data.task);
        }
      } catch (error) {
        console.log(error);
      }
    };

    if (id) getTopicById();
  }, [id]);
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`/api/todos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task: newTask }),
      });
      if (res.ok) {
        router.push("/dashboard");
      } else {
        alert("Failed to update task");
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <form onSubmit={handleSubmit}>
      <div className="flex justify-center items-center mt-5 mr-6 ml-6">
        <input
          onChange={(e) => setNewTask(e.target.value)}
          value={newTask}
          className="bg-[#FBE0B5]  mt-15  w-full  rounded-[15] h-[60px] text-center text-[#B4875D]"
          type="text"
          name="input"
          placeholder="Type in your task"
        />

        <button
          type="submit"
          className="inline-flex items-center justify-center whitespace-nowrap px-7 py-4 mt-15 ml-3  bg-[#CDA47E] hover:bg-[#b98b68] text-[#6d3b17] rounded-lg"
        >
          Edit Task
        </button>
      </div>
    </form>
  );
};
export default UpdateForm;
