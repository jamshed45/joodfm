import React from "react";

interface ListProps {
  items?: React.ReactNode[]; // can be string or JSX
  className?: string;
}

export default function List({ items = [], className = "" }: ListProps) {
  return (
    <ul className={`list-disc list-inside mb-6 space-y-1 ${className}`}>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}
