import type { HTMLAttributes, ReactNode } from "react";
import { ChevronDown } from "lucide-react";

type AccordionProps = Omit<HTMLAttributes<HTMLDetailsElement>, "title"> & {
  title: string;
  children: ReactNode;
  headingLevel?: 2 | 3;
};

export function Accordion({
  title,
  children,
  headingLevel = 3,
  className = "",
  ...props
}: AccordionProps) {
  return (
    <details
      className={`group border-b border-cream-dark ${className}`}
      {...props}
    >
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold text-ink marker:hidden [&::-webkit-details-marker]:hidden">
        <span role="heading" aria-level={headingLevel}>
          {title}
        </span>
        <ChevronDown
          aria-hidden="true"
          className="size-5 shrink-0 text-petrol transition-transform group-open:rotate-180 motion-reduce:transition-none"
        />
      </summary>
      <div className="pb-5 pr-8 leading-7 text-ink-muted">{children}</div>
    </details>
  );
}
