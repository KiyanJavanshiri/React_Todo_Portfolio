import React, { useContext, useState } from "react";
import { createPortal } from "react-dom";
import { ContextTodo } from "@/context/ContextTodo";
import Button from "@/components/Button/Button";
import TodoCreateModal from "./TodoCreateModal";
import PlusIcon from "@/assets/plus.svg?react";
import FilterIcon from "@/assets/filter.svg?react";

const TodoContent = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { todo } = useContext(ContextTodo);

  const handleCloseModal = () => {
    setIsOpen(!isOpen);
  };

  console.log("todo: ", todo)

  return (
    <>
      <div className="">
        <div className="flex justify-start items-center gap-x-4">
          <Button
            onClick={handleCloseModal}
            className="rounded-[10px] p-2 flex justify-center items-center gap-x-2 bg-purple-700 text-white text-[14px] leading-[140%] font-medium"
          >
            <PlusIcon className="w-5 h-5" />
            <span>New Task</span>
          </Button>
          <Button
            onClick={() => {}}
            className="rounded-[10px] p-2 flex justify-center items-center gap-x-2 text-black text-[14px] leading-[140%] font-medium border border-solid border-[rgba(0,0,0,30%)]"
          >
            <FilterIcon className="w-5 h-5" />
            <span>Filters</span>
          </Button>
        </div>
      </div>
      {isOpen &&
        createPortal(
          <TodoCreateModal isOpen={isOpen} onClose={handleCloseModal} />,
          document.body
        )}
    </>
  );
};

export default TodoContent;
