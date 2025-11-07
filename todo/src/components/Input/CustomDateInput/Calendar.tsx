import React, { use, useState } from "react";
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
  sub,
  add,
} from "date-fns";
import Button from "@/components/Button/Button";

const WEEKDAYS = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];

const Calendar = () => {
  const today = startOfToday();

  // храню выбранный день и первый день текущего месяца (Date), а не строку
  const [selectedDay, setSelectedDay] = useState(today);
  const [firstDayOfCurrentMonth, setFirstDayOfCurrentMonth] = useState(
    startOfMonth(today)
  );

  // массив дней, который покрывает все недели месяца (с начала недели до конца)
  const daysOfMonth = eachDayOfInterval({
    start: firstDayOfCurrentMonth,
    end: endOfWeek(endOfMonth(firstDayOfCurrentMonth)),
  });

  const nextMonth = () => {
    const firstDayOfNextMonth = add(firstDayOfCurrentMonth, { months: 1 });
    setFirstDayOfCurrentMonth(startOfMonth(firstDayOfNextMonth));
    console.log("worked");
  };

  const prevMonth = () => {
    const firstDayOfPrevMonth = sub(firstDayOfCurrentMonth, { months: 1 });
    setFirstDayOfCurrentMonth(startOfMonth(firstDayOfPrevMonth));
  };

  return (
    <div className="">
      <div className="">
        <div className="">
          <h3>{format(firstDayOfCurrentMonth, "MMMM yyyy")}</h3>
          <div className="">
            <button>prev</button>
            <button type="button" onClick={nextMonth}>next</button>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-x-3">
          {WEEKDAYS.map((day, i) => (
            <div className="w-full text-center" key={i}>
              {day}
            </div>
          ))}
          {daysOfMonth.map((day, i) => {
            return (
              <div key={i}>
                <Button
                  onClick={() => {
                    setSelectedDay(day);
                  }}
                  className={cn("p-2 rounded-full text-center block w-full", {
                    "text-red-500": isToday(day),
                    "text-black": isSameMonth(day, today),
                    "text-gray-200": !isSameMonth(day, today),
                    "bg-gray-400": isEqual(day, selectedDay),
                    "bg-red-400": isEqual(day, selectedDay) && isToday(day),
                  })}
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
