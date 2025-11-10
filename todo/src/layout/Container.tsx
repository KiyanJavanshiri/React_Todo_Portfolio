import React, { type ReactNode } from "react";

const Container = ({ children }: { children: ReactNode }) => {
  return <div className="px-4 mx-auto max-w-[700px]">{children}</div>;
};

export default Container;
