import React, { useEffect, useState, type ChangeEvent } from "react";
import type { FieldValuesType } from "@/utils/types";
import { fieldValidation } from "@/utils/fieldValidation";
import CustomDateInput from "@/components/Input/CustomDateInput/CustomDateInput";
import Button from "@/components/Button/Button";
import ExitIcon from "@/assets/x.svg?react";

interface TodoCreateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FieldErrorsType {
  title: string;
  priority: string;
  date: string;
}

const initialValues: FieldValuesType = {
  title: "",
  priority: "Low",
  date: "",
};
const errors = {
  title: "",
  priority: "",
  date: "",
};

const TodoCreateModal = (props: TodoCreateModalProps) => {
  const [fields, setFields] = useState<FieldValuesType>(initialValues);
  const [fieldErrors, setFieldErrors] = useState<FieldErrorsType>(errors);
  const { isOpen, onClose } = props;

  // console.log("error:", fieldErrors);
  // console.log("data:", fields);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const key = name as keyof FieldValuesType;
    setFields((prev) => ({
      ...prev,
      [key]: value,
    }));

    const error = fieldValidation(key, value);
    setFieldErrors((prev) => ({ ...prev, [key]: error }));
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    isOpen && (
      <div className="fixed inset-0 bg-[rgba(0,0,0,40%)]">
        <div className="fixed top-1/2 left-1/2 -translate-1/2 z-1 bg-white w-[600px] px-5 py-3 rounded-[10px]">
          <div className="">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-[18px] text-black font-bold leading-[143%]">
                Create Task
              </h2>
              <Button className="" onClick={onClose}>
                <ExitIcon />
              </Button>
            </div>
            <form className="flex flex-col gap-y-3">
              <div className="">
                <input
                  type="text"
                  onChange={(e) => {
                    handleChange(e);
                  }}
                  maxLength={40}
                  name="title"
                  className="outline-none w-full text-base text-black font-medium leading-[143%] placeholder:text-[rgba(0,0,0,40%)]"
                  placeholder="Task Name"
                />
                {!!fieldErrors.title && <p className="font-normal text-red-500 text-xs mt-1">{fieldErrors.title}</p>}
              </div>
              <div className="">
                {/* <input
                  type="date"
                  onChange={(e) => {
                    handleChange(e);
                  }}
                  maxLength={40}
                  name="title"
                  className="outline-none w-full text-base text-black font-medium leading-[143%] placeholder:text-[rgba(0,0,0,40%)]"
                  placeholder="Task Name"
                /> */}
                <CustomDateInput/>
                {!!fieldErrors.title && <p>{fieldErrors.title}</p>}
              </div>
            </form>
          </div>
        </div>
      </div>
    )
  );
};

export default TodoCreateModal;
