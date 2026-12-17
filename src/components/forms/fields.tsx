import { ChevronDown } from "lucide-react";
import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "../ui";

const control =
  "w-full rounded-[10px] bg-white px-4 py-3.5 text-base text-ink ring-[1.5px] ring-inset ring-line outline-none transition-shadow placeholder:text-ink/40 focus:ring-2 focus:ring-sky aria-[invalid=true]:ring-accent";

export function Field({
  label,
  required,
  children,
  hint,
  className,
  htmlFor,
}: {
  label: string;
  required?: boolean;
  children: ReactNode;
  hint?: string;
  className?: string;
  htmlFor: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={htmlFor} className="flex gap-1 text-sm font-medium">
        {label}
        {required && <span className="text-accent">*</span>}
      </label>
      {children}
      {hint && <p className="text-[13px] leading-5 text-ink-soft">{hint}</p>}
    </div>
  );
}

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn(control, props.className)} />;
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={cn(control, "min-h-[130px] resize-y", props.className)} />;
}

export function Select({
  children,
  placeholder,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { placeholder: string }) {
  return (
    <div className="relative">
      <select
        {...props}
        defaultValue={props.value === undefined ? (props.defaultValue ?? "") : undefined}
        className={cn(control, "appearance-none pr-10 invalid:text-ink/40", props.className)}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {children}
      </select>
      <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 size-[18px] -translate-y-1/2" />
    </div>
  );
}

/** Hidden honeypot field: bots fill it in, people never see it. */
export function Honeypot() {
  return (
    <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
  );
}
