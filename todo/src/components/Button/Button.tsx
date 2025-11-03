import React, { type ButtonHTMLAttributes, type ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  className: string;
  onClick: () => void;
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  href?: string;
}

const Button = (props: ButtonProps) => {
  const { children, className, onClick, type = "button", href } = props;

  const Component = href ? "a" : "button";

  return (
    <Component
      className={`cursor-pointer ` + className}
      onClick={onClick}
      type={!href ? type : undefined}
      href={href}
    >
      {children}
    </Component>
  );
};

export default Button;
