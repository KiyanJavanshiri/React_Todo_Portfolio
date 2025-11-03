import React, { useEffect } from "react";
import Button from "@/components/Button/Button";
import ExitIcon from "@/assets/x.svg?react";

interface TodoCreateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TodoCreateModal = (props: TodoCreateModalProps) => {
  const { isOpen, onClose } = props;

  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    isOpen && (
      <div className="fixed inset-0 bg-[rgba(0,0,0,40%)]">
        <div className="fixed top-1/2 left-1/2 -translate-1/2 z-1 bg-white w-[600px] px-5 py-3">
          <div className="">
            <div className="">
              <h2>Create Task</h2>
              <Button className="" onClick={onClose}>
                <ExitIcon />
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  );
};

export default TodoCreateModal;
