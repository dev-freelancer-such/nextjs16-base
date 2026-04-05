"use client";

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import * as React from "react";

import { cn } from "@/lib/utils";

/* ── Root ─────────────────────────────────────────────────────────────────── */
const Dialog = DialogPrimitive.Root;

/* ── Trigger ──────────────────────────────────────────────────────────────── */
const DialogTrigger = DialogPrimitive.Trigger;

/* ── Close ────────────────────────────────────────────────────────────────── */
const DialogClose = DialogPrimitive.Close;

/* ── Backdrop ─────────────────────────────────────────────────────────────── */
const DialogBackdrop = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Backdrop>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Backdrop
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 bg-black/60 backdrop-blur-sm",
      "data-ending-style:opacity-0 data-starting-style:opacity-0",
      "transition-opacity duration-200",
      className
    )}
    {...props}
  />
));
DialogBackdrop.displayName = "DialogBackdrop";

/* ── Popup ────────────────────────────────────────────────────────────────── */
const DialogPopup = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Popup>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Popup
    ref={ref}
    className={cn(
      // Layout
      "fixed top-1/2 left-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2",
      // Visual
      "border-border bg-background rounded-xl border shadow-2xl",
      "p-6",
      // Transitions
      "data-starting-style:scale-95 data-starting-style:opacity-0",
      "data-ending-style:scale-95 data-ending-style:opacity-0",
      "transition-[transform,opacity] duration-200",
      className
    )}
    {...props}
  />
));
DialogPopup.displayName = "DialogPopup";

/* ── Content (Portal + Backdrop + Popup bundled) ─────────────────────────── */
export interface DialogContentProps extends React.ComponentPropsWithoutRef<
  typeof DialogPrimitive.Popup
> {
  /** Hide the default close (×) button */
  hideCloseButton?: boolean;
}

const DialogContent = React.forwardRef<HTMLDivElement, DialogContentProps>(
  ({ className, children, hideCloseButton = false, ...props }, ref) => (
    <DialogPrimitive.Portal>
      <DialogBackdrop />
      <DialogPopup ref={ref} className={className} {...props}>
        {children}
        {!hideCloseButton && (
          <DialogPrimitive.Close
            aria-label="Close dialog"
            className="text-muted-foreground ring-offset-background focus-visible:ring-ring absolute top-4 right-4 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none"
          >
            <X className="size-4" />
          </DialogPrimitive.Close>
        )}
      </DialogPopup>
    </DialogPrimitive.Portal>
  )
);
DialogContent.displayName = "DialogContent";

/* ── Header ───────────────────────────────────────────────────────────────── */
const DialogHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn("mb-4 flex flex-col gap-1.5 pr-6", className)}
    {...props}
  />
);
DialogHeader.displayName = "DialogHeader";

/* ── Footer ───────────────────────────────────────────────────────────────── */
const DialogFooter = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
      className
    )}
    {...props}
  />
);
DialogFooter.displayName = "DialogFooter";

/* ── Title ────────────────────────────────────────────────────────────────── */
const DialogTitle = React.forwardRef<
  HTMLHeadingElement,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn(
      "text-lg leading-none font-semibold tracking-tight",
      className
    )}
    {...props}
  />
));
DialogTitle.displayName = "DialogTitle";

/* ── Description ──────────────────────────────────────────────────────────── */
const DialogDescription = React.forwardRef<
  HTMLParagraphElement,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn("text-muted-foreground text-sm", className)}
    {...props}
  />
));
DialogDescription.displayName = "DialogDescription";

export {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogTitle,
  DialogTrigger,
};
