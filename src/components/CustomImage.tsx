import React from "react";

interface CustomImageProps {
  src: string;
  alt: string;
  className?: string;
}

export default function CustomImage({
  src,
  alt,
  className = "",
}: CustomImageProps) {
  return (
    <img
      src={src}
      alt={alt}
      className={` ${className}`}
    />
  );
}
