import React, { useState, type ChangeEvent } from "react";
import type { FieldValuesType } from "@/utils/types";
import Calendar from "./Calendar";
import CalendarIcon from "@/assets/calendar.svg?react";

interface CustomDateInputProps {
  onChange: (
    e?: ChangeEvent<HTMLInputElement>,
    customValue?: {
      name: keyof FieldValuesType;
      value: FieldValuesType[keyof FieldValuesType];
    }
  ) => void;
}

const CustomDateInput = ({ onChange }: CustomDateInputProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [date, setDate] = useState("");

  const handleOpenCalendar = () => {
    setIsOpen(!isOpen);
    console.log("im working");
  };

  const handleSetDate = (date: string) => {
    setDate(date);
    onChange(undefined, { name: "date", value: date });
    handleOpenCalendar();
  };

  return (
    <>
      <div className="relative inline">
        <div
          className="inline-flex justify-start items-center gap-x-3 px-3 py-1.5 rounded-[10px] border border-solid border-[rgba(0,0,0,10%)] cursor-pointer"
          onClick={handleOpenCalendar}
        >
          <span>{date || "dd-MM-yyyy"}</span>
          <picture>
            <CalendarIcon />
          </picture>
        </div>
        {isOpen && (
          <Calendar
            onClose={handleOpenCalendar}
            handleSetDate={handleSetDate}
          />
        )}
      </div>
    </>
  );
};

export default CustomDateInput;
