import React from "react";

type HeadingProps<T extends React.ElementType> = {
  children: React.ReactNode;
  className?: string;
  as?: T;
} & Omit<React.ComponentPropsWithoutRef<T>, "as" | "children">;

export default function Heading<T extends React.ElementType = "h2">({
  children,
  className = "",
  as,
  ...rest
}: HeadingProps<T>) {
  const Tag = as || "h2";

  return (
    <Tag className={`font-bold text-primary ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
