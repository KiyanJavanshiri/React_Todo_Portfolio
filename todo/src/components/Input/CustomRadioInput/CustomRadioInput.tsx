import React, { type ChangeEvent } from "react";
import type { FieldValuesType, TaskPriority } from "@/utils/types";

interface CustomRadioInputProps {
  handleChange: (
    e?: ChangeEvent<HTMLInputElement>,
    customValue?: {
      name: keyof FieldValuesType;
      value: FieldValuesType[keyof FieldValuesType];
    }
  ) => void;
  options: {
    label: string;
    value: TaskPriority;
  }[];
  id: string;
}

const CustomRadioInput = ({
  handleChange,
  options,
  id,
}: CustomRadioInputProps) => {
  return (
    <ul className="flex justify-start items-center gap-x-4">
      {options.map((opt, i) => {
        const optId = `${id}-${String(opt.value)}`;
        return (
          <label
            htmlFor={optId}
            key={i}
            className="block px-3 py-1 relative border border-solid border-[rgba(0,0,0,10%)] rounded-[30px] cursor-pointer group has-[input:checked]:border-purple-500 has-[input:checked]:bg-purple-100"
          >
            <input
              type="radio"
              name="priority"
              id={optId}
              value={opt.value}
              className="absolute opacity-0"
              onChange={(e) => handleChange(e)}
            />
            <p className="text-[rgba(0,0,0,40%)] leading-[143%] font-medium text-base group-has-[input:checked]:text-purple-500">
              {opt.label}
            </p>
          </label>
        );
      })}
    </ul>
  );
};

export default CustomRadioInput;
