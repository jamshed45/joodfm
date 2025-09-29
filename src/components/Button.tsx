import React from "react";

interface ButtonProps {
  url?: string;
  text: string;
  className?: string;
}

export default function Button({ url = "#", text, className = "" }: ButtonProps) {
  return (
    <a
      href={url}
      className={`bg-[#0a2e68] text-white px-6 py-3 rounded-lg shadow hover:bg-blue-hover transition inline-block ${className}`}
    >
      {text}
    </a>
  );
}
