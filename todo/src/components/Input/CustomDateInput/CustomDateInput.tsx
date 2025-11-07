import React, { useState } from "react";
import Calendar from "./Calendar";
import CalendarIcon from "@/assets/calendar.svg?react";

const CustomDateInput = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [date, setDate] = useState("");

  const handleOpenCalendar = () => {
    setIsOpen(!isOpen);
    console.log("im working");
  };

  const handleSetDate = (date: string) => {
    setDate(date)
    handleOpenCalendar();
  }

  return (
    <>
      <div className="relative inline">
        <div
          className="inline-flex justify-start items-center gap-x-3 px-3 py-1.5 rounded-[10px] border border-solid border-[rgba(0,0,0,10%)] cursor-pointer"
          onClick={handleOpenCalendar}
        >
          <span>{date}</span>
          <picture>
            <CalendarIcon />
          </picture>
        </div>
        {isOpen && <Calendar onClose={handleOpenCalendar} handleSetDate={handleSetDate}/>}
      </div>
    </>
  );
};

export default CustomDateInput;
