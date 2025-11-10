import React, {
  useEffect,
  useState,
  useContext,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { ContextTodo } from "@/context/ContextTodo";
import type { FieldValuesType, Task } from "@/utils/types";
import { fieldValidation } from "@/utils/fieldValidation";
import CustomDateInput from "@/components/Input/CustomDateInput/CustomDateInput";
import CustomRadioInput from "@/components/Input/CustomRadioInput/CustomRadioInput";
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
  const { handleAddTask } = useContext(ContextTodo);
  const { isOpen, onClose } = props;

  const handleChange = <T extends FieldValuesType, K extends keyof T>(
    e?: ChangeEvent<HTMLInputElement>,
    customValue?: { name: K; value: T[K] }
  ) => {
    const { name, value } = customValue !== undefined ? customValue : e!.target;
    const key = name as keyof FieldValuesType;
    const strValue = value === undefined || value === null ? "" : String(value);
    setFields((prev) => ({
      ...prev,
      [key]: value,
    }));

    const error = fieldValidation(key, strValue);
    setFieldErrors((prev) => ({ ...prev, [key]: error }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if ((errors.date === "" && errors.priority === "" && errors.title === "") && (fields.date && fields.priority && fields.title)) {
      const task = {
        id: Math.round(Math.random() * 100),
        isCompleted: false,
        ...fields,
      } as Task;
      handleAddTask(task);
      onClose();
    }
    return;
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
            <form onSubmit={(e) => handleSubmit(e)}>
              <div className="mb-3">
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
                {!!fieldErrors.title && (
                  <p className="font-normal text-red-500 text-xs mt-1">
                    {fieldErrors.title}
                  </p>
                )}
              </div>
              <div className="mb-3">
                <CustomDateInput onChange={handleChange} />
                {!!fieldErrors.date && <p>{fieldErrors.date}</p>}
              </div>
              <div className="mb-3">
                <CustomRadioInput
                  handleChange={handleChange}
                  options={[
                    { label: "Low", value: "Low" },
                    { label: "Medium", value: "Mid" },
                    { label: "High", value: "High" },
                  ]}
                  id="priority"
                />
                {!!fieldErrors.priority && <p>{fieldErrors.priority}</p>}
              </div>
              <div className="flex justify-end">
                <Button
                  type="submit"
                  className="inline-block px-5 py-2 rounded-[20px] bg-purple-600 text-white font-medium"
                >
                  Create Task
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    )
  );
};

export default TodoCreateModal;
