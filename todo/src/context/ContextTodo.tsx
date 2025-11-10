import React, { useState, createContext, type ReactNode } from "react";
import type { Task } from "@/utils/types.ts";

interface ContextTodoType {
  notifications: {
    id: number;
    title: string;
    timestamp: Date;
  }[];
  todo: Task[];
  handleAddTask: (data: Task) => void;
  handleDeleteTask: (id: number) => void;
  handleIsCompleted: (id: number) => void;
  handleUpdateTask: (data: Task) => void;
}

const defaultContextValue: ContextTodoType = {
  notifications: [],
  todo: [],
  handleAddTask: () => {},
  handleDeleteTask: () => {},
  handleIsCompleted: () => {},
  handleUpdateTask: () => {},
};

const ContextTodo = createContext<ContextTodoType>(defaultContextValue);

const ContextProvider = ({ children }: { children: ReactNode }) => {
  const [todo, setTodo] = useState<Task[]>([]);
  const [notifications, setNotifications] = useState([]);

  const handleAddTask = (data: Task) => {
    setTodo((prev) => [...prev, data]);
  };

  const handleDeleteTask = (id: number) => {
    setTodo((prev) => prev.filter((task) => task.id !== id));
  };

  const handleIsCompleted = (id: number) => {
    setTodo((prev) =>
      prev.map((task) => {
        if (task.id === id) {
          task.isCompleted = !task.isCompleted;
        }
        return task;
      })
    );
  };

  const handleUpdateTask = (data: Task) => {
    setTodo((prev) =>
      prev.map((task) => {
        if (task.id === data.id) {
          return data;
        }
        return task;
      })
    );
  };

  return (
    <ContextTodo.Provider
      value={{
        todo,
        notifications,
        handleAddTask,
        handleDeleteTask,
        handleIsCompleted,
        handleUpdateTask,
      }}
    >
      {children}
    </ContextTodo.Provider>
  );
};

export { ContextTodo, ContextProvider };
