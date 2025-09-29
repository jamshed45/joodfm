import React, { ReactNode, ElementType } from "react";

type HeadingProps<T extends ElementType = "h2"> = {
  children: ReactNode;
  className?: string;
  as?: T;
} & Omit<React.ComponentPropsWithoutRef<T>, "as" | "children">;

export default function Heading<T extends ElementType = "h2">({
  children,
  className = "",
  as,
  ...rest
}: HeadingProps<T>) {
  const Tag = as || "h2";

  return (
    <Tag
      className={`text-primary text-3xl md:text-4xl font-bold leading-snug ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
