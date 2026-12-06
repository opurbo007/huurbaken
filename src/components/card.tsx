import type { HTMLAttributes } from "react";

type CardProps = HTMLAttributes<HTMLDivElement>;

export function Card({ className = "", ...props }: CardProps) {
  return (
    <div
      className={`rounded-2xl border border-cream-dark bg-white p-6 shadow-sm sm:p-8 ${className}`}
      {...props}
    />
  );
}
