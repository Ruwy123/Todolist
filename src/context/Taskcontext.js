"use client";
import { createContext, useContext, useState } from "react";

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [refreshTask, setRefreshTask] = useState(0);

  const triggerRefresh = () => {
    setRefreshTask((prev) => prev + 1);
  };
  return (
    <TaskContext.Provider value={{ refreshTask, triggerRefresh }}>
      {children}
    </TaskContext.Provider>
  );
};
export const useTaskRefresh = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTaskRefresh must be used within TaskProvider");
  } else {
    return context;
  }
};
