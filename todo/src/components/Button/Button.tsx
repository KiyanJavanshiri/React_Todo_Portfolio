import React, { type ButtonHTMLAttributes, type ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  className: string;
  onClick?: () => void;
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  href?: string;
  isDisable?: boolean
}

const Button = (props: ButtonProps) => {
  const { children, className, onClick, type = "button", href, isDisable } = props;

  const Component = href ? "a" : "button";

  return (
    <Component
      className={`cursor-pointer ` + className}
      onClick={onClick}
      type={!href ? type : undefined}
      href={href}
      disabled={!href ? isDisable : undefined}
    >
      {children}
    </Component>
  );
};

export default Button;
