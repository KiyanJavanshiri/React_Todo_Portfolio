import React, { useState } from "react";
import cn from "classnames";
import {
  format,
  startOfToday,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isToday,
  endOfWeek,
  isSameMonth,
  isEqual,
  getDay,
  sub,
  add,
  startOfWeek,
  isBefore,
} from "date-fns";
import Button from "@/components/Button/Button";
import ArrowLeftIcon from "@/assets/chevron-left.svg?react";
import ArrowRightIcon from "@/assets/chevron-right.svg?react";

const WEEKDAYS = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];
const START_OF_COLUMN_CLASSES = [
  "",
  "col-start-2",
  "col-start-3",
  "col-start-4",
  "col-start-5",
  "col-start-6",
  "col-start-7",
];

interface CalendarProps {
  onClose: () => void;
  handleSetDate: (date: string) => void;
}

const Calendar = ({ onClose, handleSetDate }: CalendarProps) => {
  const today = startOfToday();

  const [selectedDay, setSelectedDay] = useState(today);
  const [firstDayOfCurrentMonth, setFirstDayOfCurrentMonth] = useState(
    startOfMonth(today)
  );

  const daysOfMonth = eachDayOfInterval({
    start: startOfWeek(firstDayOfCurrentMonth),
    end: endOfWeek(endOfMonth(firstDayOfCurrentMonth)),
  });

  const nextMonth = () => {
    const firstDayOfNextMonth = add(firstDayOfCurrentMonth, { months: 1 });
    setFirstDayOfCurrentMonth(startOfMonth(firstDayOfNextMonth));
  };

  const prevMonth = () => {
    const firstDayOfPrevMonth = sub(firstDayOfCurrentMonth, { months: 1 });
    setFirstDayOfCurrentMonth(startOfMonth(firstDayOfPrevMonth));
  };

  return (
    <div className="absolute top-1/2 left-2/3 -translate-y-1/2 w-[400px] z-10">
      <div className="p-5 rounded-[20px] border border-solid border-[rgba(0,0,0,20%)] shadow-[0_0_10px_rgba(0,0,0,10%)] bg-white">
        <div className="flex justify-between mb-6">
          <Button onClick={prevMonth} className="">
            <ArrowLeftIcon />
          </Button>
          <h3 className="text-black font-semibold leading-[143%]">
            {format(firstDayOfCurrentMonth, "MMMM yyyy")}
          </h3>
          <Button onClick={nextMonth} className="">
            <ArrowRightIcon />
          </Button>
        </div>
        <div className="grid grid-cols-7 gap-3">
          {WEEKDAYS.map((day, i) => (
            <div
              className="text-center font-semibold text-black leading-[143%]"
              key={i}
            >
              {day}
            </div>
          ))}
          {daysOfMonth.map((day, i) => {
            return (
              <div
                key={i}
                className={`${
                  i === 0 ? START_OF_COLUMN_CLASSES[getDay(day)] : ""
                } text-center`}
              >
                <Button
                  onClick={() => {
                    setSelectedDay(day);
                    handleSetDate(format(day, "yyyy-dd-MM"));
                  }}
                  className={cn(
                    "px-3 py-1 rounded-full text-center inline-block hover:bg-purple-400 hover:text-white",
                    {
                      "text-gray-700": isSameMonth(day, firstDayOfCurrentMonth),
                      "text-gray-300": !isSameMonth(
                        day,
                        firstDayOfCurrentMonth
                      ),
                      "bg-purple-400 text-white": isEqual(day, selectedDay),
                      "bg-purple-500":
                        isEqual(day, selectedDay) && isToday(day),
                    }
                  )}
                  isDisable={isBefore(day, today)}
                >
                  {format(day, "d")}
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Calendar;
