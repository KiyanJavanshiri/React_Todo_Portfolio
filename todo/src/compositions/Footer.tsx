import React, { useMemo } from "react";
import { useContext } from "react";
import { ContextTodo } from "@/context/ContextTodo";

const Footer = () => {
  const { todo } = useContext(ContextTodo);
  const inProgressTasks = useMemo(
    () => todo.filter((task) => !task.isCompleted).length,
    [todo]
  );

  return (
    <footer className="shrink-0 mt-5 pb-10">
      <p className="text-base font-medium text-black leading-[143%] mb-4">Your remaining todos: {inProgressTasks}</p>
      <p className="text-base italic text-gray-400 leading-[143%]">
        "Doing what you love is the cornerstone of having abundance in your
        life." - Wayne Dyer
      </p>
    </footer>
  );
};

export default Footer;
