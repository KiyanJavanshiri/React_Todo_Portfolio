import React, { useMemo } from "react";
import Button from "@/components/Button/Button";
import { useContext } from "react";
import { ContextTodo } from "@/context/ContextTodo";
import NotificationIcon from "@/assets/bell.svg?react";

const Header = () => {
  const { notifications } = useContext(ContextTodo);
  const activeNotifications = useMemo(
    () => notifications.length,
    [notifications]
  );

  return (
    <header className="pt-10">
      <div className="flex justify-between items-center pb-3 border-b border-solid border-gray-400">
        <h1 className="text-2xl leading-[143%] font-semibold text-black">
          To-Do
        </h1>
        <Button onClick={() => {}} className="relative">
          {activeNotifications > 0 && (
            <div
              className={`absolute -top-2 -right-2 px-[5px] ${
                activeNotifications >= 10 ? "py-[3px]" : ""
              } rounded-full bg-red-500 text-white text-xs font-medium leading-[143%]`}
            >
              {activeNotifications}
            </div>
          )}
          <NotificationIcon />
        </Button>
      </div>
    </header>
  );
};

export default Header;
