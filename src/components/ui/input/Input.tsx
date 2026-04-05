"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { Eye, EyeOff, X } from "lucide-react";
import * as React from "react";

import { cn } from "@/lib/utils";

/* ── Variants ─────────────────────────────────────────────────────────────── */
const inputVariants = cva(
  [
    "bg-background w-full rounded-lg border text-sm outline-none",
    "placeholder:text-muted-foreground transition-colors",
    "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
    "disabled:cursor-not-allowed disabled:opacity-50",
    "aria-invalid:border-destructive aria-invalid:focus-visible:ring-destructive/30",
    "read-only:bg-muted/40 read-only:cursor-default",
  ],
  {
    variants: {
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-9 px-3",
        lg: "h-10 px-4 text-base",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
);

/* ── Types ────────────────────────────────────────────────────────────────── */
type InputSize = VariantProps<typeof inputVariants>["size"];

export interface InputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "size"
> {
  /** Visual size — affects height and padding */
  size?: InputSize;
  /** Label rendered above the input */
  label?: string;
  /** Helper / hint text rendered below the input */
  hint?: string;
  /** Error message — sets aria-invalid and renders error text */
  error?: string;
  /** Icon or element on the left side (inside the border) */
  prefixIcon?: React.ReactNode;
  /** Icon or element on the right side (inside the border).
   *  Overridden by the password eye or clearable × buttons when active. */
  suffixIcon?: React.ReactNode;
  /** Show a clear (×) button when the input has a value */
  clearable?: boolean;
  /** Callback fired when the clear button is clicked */
  onClear?: () => void;
  /** Custom icon shown when password is hidden (default: Eye) */
  passwordShowIcon?: React.ReactNode;
  /** Custom icon shown when password is visible (default: EyeOff) */
  passwordHideIcon?: React.ReactNode;
  /** Render a wrapper `<div>` around the input when true (default: auto — set
   *  when label, hint, error, or adornments are provided) */
  wrapperClassName?: string;
}

/* ── Component ────────────────────────────────────────────────────────────── */
const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      size,
      label,
      hint,
      error,
      prefixIcon,
      suffixIcon,
      clearable,
      onClear,
      passwordShowIcon,
      passwordHideIcon,
      wrapperClassName,
      className,
      type = "text",
      id,
      ...props
    },
    ref
  ) => {
    const [passwordVisible, setPasswordVisible] = React.useState(false);

    const isPassword = type === "password";
    const isNumber = type === "number";
    const resolvedType = isPassword && passwordVisible ? "text" : type;

    function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
      if (isNumber) {
        // Block e, E, +, - (and – em-dash) which browsers allow in number inputs
        if (["e", "E", "+", "-"].includes(e.key)) {
          e.preventDefault();
        }
      }
      props.onKeyDown?.(e);
    }

    const generatedId = React.useId();
    const inputId = id ?? (label ? generatedId : undefined);

    const hasStartAdornment = !!prefixIcon;
    const hasEndAdornment =
      !!suffixIcon || isPassword || (clearable && !!props.value);

    const inputEl = (
      <input
        ref={ref}
        id={inputId}
        type={resolvedType}
        aria-invalid={!!error || props["aria-invalid"]}
        aria-describedby={
          error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined
        }
        {...props}
        onKeyDown={handleKeyDown}
        className={cn(
          inputVariants({ size }),
          hasStartAdornment && "pl-9",
          hasEndAdornment && "pr-9",
          className
        )}
      />
    );

    /* No wrapper needed when there's nothing to wrap around */
    const needsWrapper = !!(
      label ||
      hint ||
      error ||
      prefixIcon ||
      suffixIcon ||
      isPassword ||
      clearable
    );

    if (!needsWrapper) return inputEl;

    return (
      <div className={cn("flex flex-col gap-1.5", wrapperClassName)}>
        {/* Label */}
        {label && (
          <label
            htmlFor={inputId}
            className="text-foreground text-sm font-medium"
          >
            {label}
          </label>
        )}

        {/* Input + adornments */}
        <div className="relative">
          {/* Start adornment */}
          {prefixIcon && (
            <span className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 [&_svg]:size-4">
              {prefixIcon}
            </span>
          )}

          {inputEl}

          {/* End adornment — priority: password > clearable > custom */}
          {isPassword ? (
            <button
              type="button"
              tabIndex={-1}
              aria-label={passwordVisible ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
              onClick={() => setPasswordVisible((v) => !v)}
              className="text-muted-foreground hover:text-foreground absolute top-1/2 right-2.5 -translate-y-1/2"
            >
              {passwordVisible
                ? (passwordHideIcon ?? <EyeOff className="size-4" />)
                : (passwordShowIcon ?? <Eye className="size-4" />)}
            </button>
          ) : clearable && props.value ? (
            <button
              type="button"
              tabIndex={-1}
              aria-label="Xóa"
              onClick={onClear}
              className="text-muted-foreground hover:text-foreground absolute top-1/2 right-2.5 -translate-y-1/2"
            >
              <X className="size-4" />
            </button>
          ) : suffixIcon ? (
            <span className="text-muted-foreground pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 [&_svg]:size-4">
              {suffixIcon}
            </span>
          ) : null}
        </div>

        {/* Error */}
        {error && (
          <p id={`${inputId}-error`} className="text-destructive text-xs">
            {error}
          </p>
        )}

        {/* Hint (only shown when no error) */}
        {!error && hint && (
          <p id={`${inputId}-hint`} className="text-muted-foreground text-xs">
            {hint}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

// ─── FloatingLabelInput ──────────────────────────────────────────────────────
/**
 * Input với label nổi: lúc trống hiện như placeholder bên trong,
 * khi focus hoặc có giá trị thì label trượt lên trên border như MUI TextField.
 */
export interface FloatingLabelInputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "size" | "placeholder"
> {
  label: string;
  size?: InputSize;
  hint?: string;
  error?: string;
  prefixIcon?: React.ReactNode;
  wrapperClassName?: string;
}

const FloatingLabelInput = React.forwardRef<
  HTMLInputElement,
  FloatingLabelInputProps
>(
  (
    {
      size = "md",
      label,
      hint,
      error,
      prefixIcon,
      wrapperClassName,
      className,
      type = "text",
      id,
      onFocus,
      onBlur,
      onChange,
      value,
      defaultValue,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;

    const [focused, setFocused] = React.useState(false);
    const [internalHasValue, setInternalHasValue] =
      React.useState(!!defaultValue);

    const isControlled = value !== undefined;
    const hasValue = isControlled ? String(value).length > 0 : internalHasValue;
    const isFloating = focused || hasValue;

    const labelSizeClass =
      size === "sm" ? "text-xs" : size === "lg" ? "text-base" : "text-sm";

    return (
      <div className={cn("flex flex-col gap-1.5", wrapperClassName)}>
        {/* mt-2.5 reserves space above the input for the floating label */}
        <div className="relative mt-2.5">
          {prefixIcon && (
            <span className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 z-10 -translate-y-1/2 [&_svg]:size-4">
              {prefixIcon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            type={type}
            value={value}
            defaultValue={defaultValue}
            aria-invalid={!!error || props["aria-invalid"]}
            aria-describedby={
              error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined
            }
            onFocus={(e) => {
              setFocused(true);
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setFocused(false);
              onBlur?.(e);
            }}
            onChange={(e) => {
              if (!isControlled) setInternalHasValue(e.target.value.length > 0);
              onChange?.(e);
            }}
            {...props}
            className={cn(
              inputVariants({ size }),
              !!prefixIcon && "pl-9",
              className
            )}
          />

          <label
            htmlFor={inputId}
            className={cn(
              "bg-background pointer-events-none absolute px-1 transition-all duration-200 ease-in-out",
              isFloating
                ? cn(
                    "top-0 left-3 z-10 -translate-y-1/2 text-xs leading-none",
                    focused ? "text-ring" : "text-muted-foreground"
                  )
                : cn(
                    "top-1/2 -translate-y-1/2",
                    prefixIcon ? "left-9" : "left-3",
                    labelSizeClass,
                    "text-muted-foreground"
                  )
            )}
          >
            {label}
          </label>
        </div>

        {error && (
          <p id={`${inputId}-error`} className="text-destructive text-xs">
            {error}
          </p>
        )}
        {!error && hint && (
          <p id={`${inputId}-hint`} className="text-muted-foreground text-xs">
            {hint}
          </p>
        )}
      </div>
    );
  }
);

FloatingLabelInput.displayName = "FloatingLabelInput";

export { FloatingLabelInput, Input, inputVariants };
