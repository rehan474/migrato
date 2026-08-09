import { forwardRef, TextareaHTMLAttributes, InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface BaseProps {
  label: string;
  error?: string;
  as?: "input" | "textarea";
}

type FormInputProps = BaseProps &
  (InputHTMLAttributes<HTMLInputElement> & TextareaHTMLAttributes<HTMLTextAreaElement>);

const FormInput = forwardRef<HTMLInputElement & HTMLTextAreaElement, FormInputProps>(
  ({ label, error, as = "input", className, id, ...props }, ref) => {
    const inputId = id || label.toLowerCase().replace(/\s+/g, "-");
    const Comp: any = as;

    return (
      <div className="flex flex-col gap-1.5">
        <label htmlFor={inputId} className="text-sm font-semibold text-migdark">
          {label}
        </label>
        <Comp
          id={inputId}
          ref={ref}
          rows={as === "textarea" ? 4 : undefined}
          aria-invalid={!!error}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className={cn(
            "rounded-xl border bg-white px-4 py-3 text-sm text-migdark placeholder:text-migdark/35 transition-colors focus:border-green-600 focus:outline-none",
            error ? "border-red-400" : "border-navy-50",
            className
          )}
          {...props}
        />
        {error && (
          <p id={`${inputId}-error`} className="text-xs font-medium text-red-500">
            {error}
          </p>
        )}
      </div>
    );
  }
);
FormInput.displayName = "FormInput";

export default FormInput;
