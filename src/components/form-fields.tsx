import { useId, type ReactNode } from "react";
import type {
  InputHTMLAttributes,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";

type FieldDetails = {
  label: string;
  hint?: string;
  error?: string;
  id?: string;
};

type FieldControlProps = {
  details: FieldDetails;
  children: (id: string, describedBy?: string) => ReactNode;
};

function FieldControl({ details, children }: FieldControlProps) {
  const generatedId = useId();
  const id = details.id ?? generatedId;
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const describedBy = [
    details.hint ? hintId : null,
    details.error ? errorId : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-medium text-ink">
        {details.label}
      </label>
      {children(id, describedBy || undefined)}
      {details.hint ? (
        <p id={hintId} className="text-sm leading-6 text-ink-muted">
          {details.hint}
        </p>
      ) : null}
      {details.error ? (
        <p id={errorId} className="text-sm font-medium text-error">
          {details.error}
        </p>
      ) : null}
    </div>
  );
}

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id"> &
  FieldDetails;

export function Input({ label, hint, error, id, ...props }: InputProps) {
  return (
    <FieldControl details={{ label, hint, error, id }}>
      {(controlId, describedBy) => (
        <input
          id={controlId}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          aria-errormessage={error ? `${controlId}-error` : undefined}
          className="min-h-11 w-full rounded-lg border border-cream-dark bg-white px-3 py-2 text-ink placeholder:text-ink-muted/80"
          {...props}
        />
      )}
    </FieldControl>
  );
}

type TextareaProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id"> &
  FieldDetails;

export function Textarea({ label, hint, error, id, ...props }: TextareaProps) {
  return (
    <FieldControl details={{ label, hint, error, id }}>
      {(controlId, describedBy) => (
        <textarea
          id={controlId}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          aria-errormessage={error ? `${controlId}-error` : undefined}
          className="min-h-32 w-full resize-y rounded-lg border border-cream-dark bg-white px-3 py-2 text-ink placeholder:text-ink-muted/80"
          {...props}
        />
      )}
    </FieldControl>
  );
}

type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, "id"> &
  FieldDetails;

export function Select({
  label,
  hint,
  error,
  id,
  children,
  ...props
}: SelectProps) {
  return (
    <FieldControl details={{ label, hint, error, id }}>
      {(controlId, describedBy) => (
        <select
          id={controlId}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          aria-errormessage={error ? `${controlId}-error` : undefined}
          className="min-h-11 w-full rounded-lg border border-cream-dark bg-white px-3 py-2 text-ink"
          {...props}
        >
          {children}
        </select>
      )}
    </FieldControl>
  );
}

type CheckboxProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "id" | "type"
> &
  FieldDetails;

export function Checkbox({ label, hint, error, id, ...props }: CheckboxProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const hintId = `${controlId}-hint`;
  const errorId = `${controlId}-error`;

  return (
    <div className="flex flex-col gap-1">
      <label
        htmlFor={controlId}
        className="flex min-h-11 cursor-pointer items-center gap-3 text-ink"
      >
        <input
          id={controlId}
          type="checkbox"
          aria-invalid={Boolean(error)}
          aria-errormessage={error ? errorId : undefined}
          aria-describedby={
            [hint ? hintId : null, error ? errorId : null]
              .filter(Boolean)
              .join(" ") || undefined
          }
          className="size-5 shrink-0 accent-petrol"
          {...props}
        />
        <span>{label}</span>
      </label>
      {hint ? (
        <p id={hintId} className="pl-8 text-sm leading-6 text-ink-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="pl-8 text-sm font-medium text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}
