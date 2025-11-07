import React, { useState } from "react";
import Calendar from "./Calendar";
import CalendarIcon from "@/assets/calendar.svg?react";

const CustomDateInput = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [date, setDate] = useState("");

  const handleOpenCalendar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div 
    className="relative"
    onClick={handleOpenCalendar}
    >
      <picture>
        <CalendarIcon />
      </picture>
      <span>{date || "DD/MM/YYYY"}</span>
      <Calendar/>
      {/* {isOpen && (

      )} */}
    </div>
  );
};

export default CustomDateInput