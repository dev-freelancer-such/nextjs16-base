"use client";

import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils";
import "./Button.css";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        // ── Base ──────────────────────────────────────────
        default: "bg-primary text-primary-foreground [a]:hover:bg-primary/80",
        outline:
          "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80 aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        link: "text-primary underline-offset-4 hover:underline",

        // ── Extended ──────────────────────────────────────
        /** Brand blue — dùng design token --color-brand-* */
        brand:
          "bg-brand-500 text-white hover:bg-brand-600 active:bg-brand-700 border-0",
        /** Gradient brand */
        gradient:
          "bg-gradient-to-r from-brand-500 to-brand-700 text-white hover:from-brand-600 hover:to-brand-800 border-0",
        /** Shine sweep — shimmer chạy qua khi hover */
        shine:
          "relative overflow-hidden bg-primary text-primary-foreground before:absolute before:inset-0 before:-translate-x-full before:bg-gradient-to-r before:from-transparent before:via-white/25 before:to-transparent hover:before:translate-x-full before:transition-transform before:duration-500",
        /** Dark solid */
        dark: "bg-neutral-950 text-neutral-200 hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200 border-0",
        /** Success */
        success:
          "bg-success/15 text-success hover:bg-success/25 focus-visible:border-success/40 focus-visible:ring-success/20",
        /** Warning */
        warning:
          "bg-warning/15 text-warning hover:bg-warning/25 focus-visible:border-warning/40 focus-visible:ring-warning/20",
      },
      size: {
        // ── Base ──────────────────────────────────────────
        default:
          "h-9 gap-2 px-5 has-data-[icon=inline-end]:pr-4 has-data-[icon=inline-start]:pl-4",
        xs: "h-7 gap-1.5 rounded-[min(var(--radius-md),10px)] px-3.5 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1.5 rounded-[min(var(--radius-md),12px)] px-4 text-sm in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-10 gap-2 px-6 text-base has-data-[icon=inline-end]:pr-5 has-data-[icon=inline-start]:pl-5",
        // ── Extended ──────────────────────────────────────
        xl: "h-12 gap-2 px-8 text-base [&_svg:not([class*='size-'])]:size-5",
        "2xl":
          "h-14 gap-2.5 px-10 text-lg [&_svg:not([class*='size-'])]:size-6",
        // ── Icon ──────────────────────────────────────────
        icon: "size-8",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "size-9",
        "icon-xl": "size-11 [&_svg:not([class*='size-'])]:size-5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

// ─── Button ───────────────────────────────────────────────────────────────────
function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

// ─── SlideButton ─────────────────────────────────────────────────────────────
/**
 * Button với hiệu ứng slide text: text cũ trượt ra trái, text mới trượt vào từ phải.
 * Sử dụng `label` làm nội dung (render 2 lần — 1 visible, 1 hover).
 */
type SlideButtonProps = Omit<ButtonPrimitive.Props, "children"> &
  VariantProps<typeof buttonVariants> & {
    label: React.ReactNode;
  };

function SlideButton({
  className,
  variant = "dark",
  size = "default",
  label,
  ...props
}: SlideButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(
        buttonVariants({ variant, size }),
        "relative overflow-hidden",
        className
      )}
      {...props}
    >
      <span className="translate-x-0 transition duration-500 group-hover/button:-translate-x-[150%]">
        {label}
      </span>
      <span className="absolute translate-x-[150%] transition duration-500 group-hover/button:translate-x-0">
        {label}
      </span>
    </ButtonPrimitive>
  );
}

// ─── RevealButton ─────────────────────────────────────────────────────────────
/**
 * Button với hiệu ứng circle reveal: hình tròn expand từ trái sang phải khi hover.
 */
type RevealButtonProps = Omit<ButtonPrimitive.Props, "children"> &
  VariantProps<typeof buttonVariants> & {
    label: React.ReactNode;
    /** Màu circle reveal, mặc định brand-500 */
    revealColor?: string;
  };

function RevealButton({
  className,
  variant = "dark",
  size = "default",
  label,
  revealColor,
  ...props
}: RevealButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(
        buttonVariants({ variant, size }),
        "group relative overflow-hidden",
        className
      )}
      {...props}
    >
      <span className="relative z-10">{label}</span>
      <span className="absolute inset-0 overflow-hidden rounded-[inherit]">
        <span
          className={cn(
            "absolute left-0 aspect-square w-full origin-center -translate-x-full rounded-full transition-all duration-500 group-hover/button:-translate-x-0 group-hover/button:scale-150",
            revealColor ?? "bg-brand-500"
          )}
        />
      </span>
    </ButtonPrimitive>
  );
}

// ─── SlideUpButton ───────────────────────────────────────────────────────────
/**
 * Text cũ trượt lên trên, background skew slide vào từ dưới cùng text mới.
 */
type SlideUpButtonProps = Omit<ButtonPrimitive.Props, "children"> &
  VariantProps<typeof buttonVariants> & {
    label: React.ReactNode;
    /** Class màu background khi hover, mặc định brand-500 */
    hoverColor?: string;
  };

function SlideUpButton({
  className,
  variant = "outline",
  size = "default",
  label,
  hoverColor,
  ...props
}: SlideUpButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(
        buttonVariants({ variant, size }),
        "group relative overflow-hidden p-0",
        className
      )}
      {...props}
    >
      {/* visible text — slides up on hover */}
      <div className="inline-flex h-full w-full translate-y-0 items-center justify-center px-5 transition duration-500 group-hover/button:-translate-y-[150%]">
        {label}
      </div>
      {/* hover layer — slides in from bottom */}
      <div className="absolute inline-flex h-full w-full translate-y-full items-center justify-center text-white transition duration-500 group-hover/button:translate-y-0">
        <span
          className={cn(
            "absolute h-full w-full translate-y-full scale-y-0 skew-y-12 transition duration-500 group-hover/button:translate-y-0 group-hover/button:scale-150",
            hoverColor ?? "bg-brand-500"
          )}
        />
        <span className="relative z-10">{label}</span>
      </div>
    </ButtonPrimitive>
  );
}

// ─── ShadowButton ─────────────────────────────────────────────────────────────
/**
 * Button dịch chuyển lên-trái khi hover, để lộ shadow bậc thang phía sau.
 */
type ShadowButtonProps = Omit<ButtonPrimitive.Props, "children"> &
  VariantProps<typeof buttonVariants> & {
    label: React.ReactNode;
  };

function ShadowButton({
  className,
  variant = "outline",
  size = "default",
  label,
  ...props
}: ShadowButtonProps) {
  return (
    <div className="group relative inline-block">
      {/* shadow layer */}
      <div className="absolute inset-0 z-0 h-full w-full rounded-[inherit] transition-all duration-300 group-hover:-translate-x-3 group-hover:-translate-y-3 group-hover:[box-shadow:5px_5px_#a3a3a3,10px_10px_#d4d4d4,15px_15px_#e5e5e5]" />
      {/* actual button */}
      <ButtonPrimitive
        data-slot="button"
        className={cn(
          buttonVariants({ variant, size }),
          "relative z-10 transition-all duration-300 group-hover:-translate-x-3 group-hover:-translate-y-3",
          className
        )}
        {...props}
      >
        {label}
      </ButtonPrimitive>
    </div>
  );
}

// ─── RainbowButton ───────────────────────────────────────────────────────────
/**
 * Button với:
 *  - Viền gradient 7 màu chạy xung quanh liên tục (conic-gradient + rotate)
 *  - Hiệu ứng scale phóng/thu liên tục
 *  - Shine chạy qua lại bên trong
 */
type RainbowButtonProps = ButtonPrimitive.Props &
  Omit<VariantProps<typeof buttonVariants>, "variant">;

function RainbowButton({
  className,
  size = "default",
  children,
  ...props
}: RainbowButtonProps) {
  return (
    <div className="rainbow-btn-pulse inline-flex">
      <div className="relative overflow-hidden rounded-lg p-[2px]">
        {/* 7-color conic-gradient border — rotates continuously */}
        <div className="rainbow-btn-border pointer-events-none" />
        {/* actual button — sits above the gradient layer */}
        <ButtonPrimitive
          data-slot="button"
          className={cn(
            buttonVariants({ size }),
            "relative z-10 overflow-hidden !bg-neutral-950 !text-white dark:!bg-neutral-950 dark:!text-white",
            className
          )}
          {...props}
        >
          {/* shine sweep — back and forth */}
          <span className="rainbow-btn-shine pointer-events-none absolute inset-0 -skew-x-[15deg] bg-[linear-gradient(to_right,transparent_0%,rgba(255,255,255,0.15)_20%,rgba(255,255,255,0.85)_50%,rgba(255,255,255,0.15)_80%,transparent_100%)]" />
          <span className="relative z-10">{children}</span>
        </ButtonPrimitive>
      </div>
    </div>
  );
}

// ─── LetterFlipButton ────────────────────────────────────────────────────────
/**
 * Mỗi ký tự xoay rotateX(360deg) khi hover, với stagger delay.
 */
type LetterFlipButtonProps = Omit<ButtonPrimitive.Props, "children"> &
  VariantProps<typeof buttonVariants> & {
    label: string;
  };

function LetterFlipButton({
  className,
  variant = "outline",
  size = "default",
  label,
  ...props
}: LetterFlipButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), "group", className)}
      {...props}
    >
      <span className="relative inline-flex">
        {label.split("").map((char, i) => (
          <span
            key={i}
            className="inline-block transition-transform duration-700 group-hover:[transform:rotateX(360deg)]"
            style={{ transitionDelay: `${(i + 1) * 0.02}s` }}
          >
            {char === " " ? "\u00a0" : char}
          </span>
        ))}
      </span>
    </ButtonPrimitive>
  );
}

export {
  Button,
  buttonVariants,
  LetterFlipButton,
  RainbowButton,
  RevealButton,
  ShadowButton,
  SlideButton,
  SlideUpButton,
};
export type {
  LetterFlipButtonProps,
  RainbowButtonProps,
  RevealButtonProps,
  ShadowButtonProps,
  SlideButtonProps,
  SlideUpButtonProps,
};
