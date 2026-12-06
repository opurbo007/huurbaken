import type { HTMLAttributes } from "react";
import { Check } from "lucide-react";

export type Step = {
  label: string;
  description?: string;
};

type StepperProps = HTMLAttributes<HTMLOListElement> & {
  label: string;
  steps: readonly Step[];
  currentStep: number;
};

export function Stepper({
  label,
  steps,
  currentStep,
  className = "",
  ...props
}: StepperProps) {
  return (
    <ol aria-label={label} className={`grid gap-4 ${className}`} {...props}>
      {steps.map((step, index) => {
        const stepNumber = index + 1;
        const isComplete = stepNumber < currentStep;
        const isCurrent = stepNumber === currentStep;

        return (
          <li
            key={`${stepNumber}-${step.label}`}
            aria-current={isCurrent ? "step" : undefined}
            className="flex items-start gap-3"
          >
            <span
              aria-hidden="true"
              className={`flex size-10 shrink-0 items-center justify-center rounded-full border font-semibold ${isComplete || isCurrent ? "border-petrol bg-petrol text-white" : "border-cream-dark bg-cream text-ink-muted"}`}
            >
              {isComplete ? <Check className="size-5" /> : stepNumber}
            </span>
            <span className="flex flex-col gap-1 pt-1">
              <span className="font-semibold text-ink">{step.label}</span>
              {step.description ? (
                <span className="text-sm leading-6 text-ink-muted">
                  {step.description}
                </span>
              ) : null}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
