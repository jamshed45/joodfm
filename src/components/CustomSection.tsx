import React, { ReactNode } from "react";

interface CustomSectionProps {
  children: ReactNode;
  className?: string;
}

export default function CustomSection({ children, className = "" }: CustomSectionProps) {
  return (
    <section className={`py-12 px-5 ${className}`}>
      {children}
    </section>
  );
}
