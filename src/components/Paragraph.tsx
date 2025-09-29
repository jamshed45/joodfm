import React, { ReactNode } from "react";

interface ParagraphProps {
  children: ReactNode;
  className?: string;
}

export default function Paragraph({ children, className = "" }: ParagraphProps) {
  return (
    <p className={`leading-relaxed mb-6 ${className}`}>
      {children}
    </p>
  );
}
