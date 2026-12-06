import type { HTMLAttributes } from "react";
import { Container } from "@/components/container";

type SectionProps = HTMLAttributes<HTMLElement> & {
  contained?: boolean;
};

export function Section({
  children,
  className = "",
  contained = true,
  ...props
}: SectionProps) {
  return (
    <section className={`py-16 sm:py-24 ${className}`} {...props}>
      {contained ? <Container>{children}</Container> : children}
    </section>
  );
}
