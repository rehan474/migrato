import { useEffect, useRef, useState, useLayoutEffect } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface FormSelectProps {
  label: string;
  error?: string;
  options: string[];
  placeholder?: string;
  name: string;
  value?: string;
  onChange?: (value: string) => void;
  onBlur?: () => void;
}

/**
 * Custom-styled single-select dropdown matching the brand's card/button style.
 * The option list is rendered via a React Portal into document.body and
 * positioned against the trigger's live bounding rect — this is required so
 * the list is never clipped by an ancestor with `overflow: hidden` (e.g. the
 * multi-step form's slide-transition wrapper). Fully keyboard accessible.
 */
export default function FormSelect({
  label,
  error,
  options,
  placeholder = "Select an option",
  name,
  value,
  onChange,
  onBlur,
}: FormSelectProps) {
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(0);
  const [rect, setRect] = useState<{ top: number; left: number; width: number; openUp: boolean } | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const selectId = name;

  const updatePosition = () => {
    const el = triggerRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const spaceBelow = window.innerHeight - r.bottom;
    const openUp = spaceBelow < 260 && r.top > spaceBelow;
    setRect({ top: openUp ? r.top : r.bottom, left: r.left, width: r.width, openUp });
  };

  useLayoutEffect(() => {
    if (open) updatePosition();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onScrollOrResize = () => updatePosition();
    window.addEventListener("scroll", onScrollOrResize, true);
    window.addEventListener("resize", onScrollOrResize);
    return () => {
      window.removeEventListener("scroll", onScrollOrResize, true);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [open]);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      const target = e.target as Node;
      if (
        triggerRef.current &&
        !triggerRef.current.contains(target) &&
        listRef.current &&
        !listRef.current.contains(target)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const selectOption = (opt: string) => {
    onChange?.(opt);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!open) setOpen(true);
      else selectOption(options[highlighted]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setHighlighted((h) => Math.min(h + 1, options.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlighted((h) => Math.max(h - 1, 0));
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={selectId} className="text-sm font-semibold text-migdark">
        {label}
      </label>
      <div className="relative">
        <button
          ref={triggerRef}
          type="button"
          id={selectId}
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-invalid={!!error}
          aria-describedby={error ? `${selectId}-error` : undefined}
          onClick={() => setOpen((o) => !o)}
          onKeyDown={onKeyDown}
          onBlur={onBlur}
          className={cn(
            "flex w-full items-center justify-between rounded-xl border bg-white px-4 py-3 text-left text-sm transition-colors focus:border-green-600 focus:outline-none",
            error ? "border-red-400" : "border-navy-50",
            value ? "text-migdark" : "text-migdark/35"
          )}
        >
          <span>{value || placeholder}</span>
          <ChevronDown className={cn("h-4 w-4 text-navy-600 transition-transform", open && "rotate-180")} />
        </button>

        {open &&
          rect &&
          createPortal(
            <ul
              ref={listRef}
              role="listbox"
              style={{
                position: "fixed",
                top: rect.openUp ? undefined : rect.top + 8,
                bottom: rect.openUp ? window.innerHeight - rect.top + 8 : undefined,
                left: rect.left,
                width: rect.width,
              }}
              className="z-[100] max-h-72 overflow-auto rounded-xl border border-navy-50 bg-white p-1.5 shadow-cardHover"
            >
              {options.map((opt, i) => (
                <li
                  key={opt}
                  role="option"
                  aria-selected={value === opt}
                  onMouseEnter={() => setHighlighted(i)}
                  onClick={() => selectOption(opt)}
                  className={cn(
                    "flex cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-colors",
                    highlighted === i ? "bg-green-50 text-green-700" : "text-migdark",
                    value === opt && "font-semibold"
                  )}
                >
                  {opt}
                  {value === opt && <Check className="h-4 w-4 text-green-600" />}
                </li>
              ))}
            </ul>,
            document.body
          )}
      </div>
      {error && (
        <p id={`${selectId}-error`} className="text-xs font-medium text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}
