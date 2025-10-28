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
    <footer>
      <p>Your remaining todos: {inProgressTasks}</p>
      <p>
        "Doing what you love is the cornerstone of having abundance in your
        life." - Wayne Dyer
      </p>
    </footer>
  );
};

export default Footer;
