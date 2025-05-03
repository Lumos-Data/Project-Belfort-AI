// src/components/Card.jsx
import React from "react";

export default function Card({ children, className = "" }) {
  return (
    <div
      className={[
        "bg-white",
        "rounded-2xl",
        "shadow-lg",
        "p-6",
        "transition-transform",
        "hover:-translate-y-1",
        "hover:shadow-xl",
        className,
      ].join(" ")}
    >
      {children}
    </div>
  );
}
