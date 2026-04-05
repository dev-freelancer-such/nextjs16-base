import * as React from "react";

import { cn } from "@/lib/utils";

// --- Shared base type ---
type TextProps<T extends React.ElementType = React.ElementType> = {
  as?: React.ElementType;
  className?: string;
  children?: React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

// --- Sub-components ---

/**
 * Display — hero/landing page
 * base:30 xs:36 sm:48 md:60 lg:72 xl:96 2xl:128
 */
const Display = React.forwardRef<HTMLHeadingElement, TextProps<"h1">>(
  ({ as: Tag = "h1", className, ...props }, ref) => (
    <Tag
      ref={ref}
      className={cn(
        "xs:text-4xl scroll-m-20 text-3xl font-black tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl",
        className
      )}
      {...props}
    />
  )
);
Display.displayName = "Typography.Display";

/**
 * H1 — page title
 * base:24 xs:30 sm:30 md:36 lg:48 xl:48 2xl:60
 */
const H1 = React.forwardRef<HTMLHeadingElement, TextProps<"h1">>(
  ({ as: Tag = "h1", className, ...props }, ref) => (
    <Tag
      ref={ref}
      className={cn(
        "xs:text-3xl scroll-m-20 text-2xl font-extrabold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl xl:text-5xl 2xl:text-6xl",
        className
      )}
      {...props}
    />
  )
);
H1.displayName = "Typography.H1";

/**
 * H2 — section title
 * base:20 xs:24 sm:24 md:30 lg:36 xl:36 2xl:48
 */
const H2 = React.forwardRef<HTMLHeadingElement, TextProps<"h2">>(
  ({ as: Tag = "h2", className, ...props }, ref) => (
    <Tag
      ref={ref}
      className={cn(
        "xs:text-2xl scroll-m-20 text-xl font-semibold tracking-tight sm:text-2xl md:text-3xl lg:text-4xl xl:text-4xl 2xl:text-5xl",
        className
      )}
      {...props}
    />
  )
);
H2.displayName = "Typography.H2";

/**
 * H3 — sub-section title
 * base:18 xs:20 sm:20 md:24 lg:30 xl:30 2xl:36
 */
const H3 = React.forwardRef<HTMLHeadingElement, TextProps<"h3">>(
  ({ as: Tag = "h3", className, ...props }, ref) => (
    <Tag
      ref={ref}
      className={cn(
        "xs:text-xl scroll-m-20 text-lg font-semibold tracking-tight sm:text-xl md:text-2xl lg:text-3xl xl:text-3xl 2xl:text-4xl",
        className
      )}
      {...props}
    />
  )
);
H3.displayName = "Typography.H3";

/**
 * H4 — card/panel title
 * base:16 xs:18 sm:18 md:20 lg:24 xl:24 2xl:30
 */
const H4 = React.forwardRef<HTMLHeadingElement, TextProps<"h4">>(
  ({ as: Tag = "h4", className, ...props }, ref) => (
    <Tag
      ref={ref}
      className={cn(
        "xs:text-lg scroll-m-20 text-base font-semibold tracking-tight sm:text-lg md:text-xl lg:text-2xl xl:text-2xl 2xl:text-3xl",
        className
      )}
      {...props}
    />
  )
);
H4.displayName = "Typography.H4";

/**
 * H5 — widget/sidebar title
 * base:14 xs:16 sm:16 md:18 lg:20 xl:20 2xl:24
 */
const H5 = React.forwardRef<HTMLHeadingElement, TextProps<"h5">>(
  ({ as: Tag = "h5", className, ...props }, ref) => (
    <Tag
      ref={ref}
      className={cn(
        "xs:text-base scroll-m-20 text-sm font-semibold tracking-tight sm:text-base md:text-lg lg:text-xl xl:text-xl 2xl:text-2xl",
        className
      )}
      {...props}
    />
  )
);
H5.displayName = "Typography.H5";

/**
 * H6 — label-level heading
 * base:12 xs:14 sm:14 md:16 lg:18 xl:18 2xl:20
 */
const H6 = React.forwardRef<HTMLHeadingElement, TextProps<"h6">>(
  ({ as: Tag = "h6", className, ...props }, ref) => (
    <Tag
      ref={ref}
      className={cn(
        "xs:text-sm scroll-m-20 text-xs font-semibold tracking-tight sm:text-sm md:text-base lg:text-lg xl:text-lg 2xl:text-xl",
        className
      )}
      {...props}
    />
  )
);
H6.displayName = "Typography.H6";

/**
 * P — body paragraph
 * base:14 sm:16 — stable for readability
 */
const P = React.forwardRef<HTMLParagraphElement, TextProps<"p">>(
  ({ as: Tag = "p", className, ...props }, ref) => (
    <Tag
      ref={ref}
      className={cn("text-sm leading-7 sm:text-base", className)}
      {...props}
    />
  )
);
P.displayName = "Typography.P";

/**
 * Lead — intro paragraph, larger & muted
 * base:16 sm:18 lg:20 2xl:24
 */
const Lead = React.forwardRef<HTMLParagraphElement, TextProps<"p">>(
  ({ as: Tag = "p", className, ...props }, ref) => (
    <Tag
      ref={ref}
      className={cn(
        "text-muted-foreground text-base leading-relaxed sm:text-lg lg:text-xl 2xl:text-2xl",
        className
      )}
      {...props}
    />
  )
);
Lead.displayName = "Typography.Lead";

/**
 * Large — emphasized body text
 * base:16 sm:18 lg:20
 */
const Large = React.forwardRef<HTMLDivElement, TextProps<"div">>(
  ({ as: Tag = "div", className, ...props }, ref) => (
    <Tag
      ref={ref}
      className={cn("text-base font-semibold sm:text-lg lg:text-xl", className)}
      {...props}
    />
  )
);
Large.displayName = "Typography.Large";

/**
 * Small — fine print
 * base:12 sm:14
 */
const Small = React.forwardRef<HTMLElement, TextProps<"small">>(
  ({ as: Tag = "small", className, ...props }, ref) => (
    <Tag
      ref={ref}
      className={cn("text-xs leading-none font-medium sm:text-sm", className)}
      {...props}
    />
  )
);
Small.displayName = "Typography.Small";

/**
 * Muted — helper/secondary text
 * base:12 sm:14
 */
const Muted = React.forwardRef<HTMLParagraphElement, TextProps<"p">>(
  ({ as: Tag = "p", className, ...props }, ref) => (
    <Tag
      ref={ref}
      className={cn("text-muted-foreground text-xs sm:text-sm", className)}
      {...props}
    />
  )
);
Muted.displayName = "Typography.Muted";

/**
 * Caption — image/table captions
 * fixed: 12px, muted
 */
const Caption = React.forwardRef<HTMLElement, TextProps<"span">>(
  ({ as: Tag = "span", className, ...props }, ref) => (
    <Tag
      ref={ref}
      className={cn("text-muted-foreground text-xs leading-4", className)}
      {...props}
    />
  )
);
Caption.displayName = "Typography.Caption";

/**
 * Label — form labels, tight UI text
 * fixed: 14px, medium, tight leading
 */
const Label = React.forwardRef<HTMLElement, TextProps<"span">>(
  ({ as: Tag = "span", className, ...props }, ref) => (
    <Tag
      ref={ref}
      className={cn(
        "text-sm leading-none font-medium tracking-wide",
        className
      )}
      {...props}
    />
  )
);
Label.displayName = "Typography.Label";

/**
 * Overline — eyebrow text above headings
 * fixed: 12px, uppercase, wide tracking
 */
const Overline = React.forwardRef<HTMLElement, TextProps<"span">>(
  ({ as: Tag = "span", className, ...props }, ref) => (
    <Tag
      ref={ref}
      className={cn(
        "text-muted-foreground text-xs font-semibold tracking-widest uppercase",
        className
      )}
      {...props}
    />
  )
);
Overline.displayName = "Typography.Overline";

/**
 * Blockquote — pull quotes
 * base:14 sm:16 lg:18
 */
const Blockquote = React.forwardRef<HTMLQuoteElement, TextProps<"blockquote">>(
  ({ as: Tag = "blockquote", className, ...props }, ref) => (
    <Tag
      ref={ref}
      className={cn(
        "border-border text-muted-foreground border-l-2 pl-6 text-sm italic sm:text-base lg:text-lg",
        className
      )}
      {...props}
    />
  )
);
Blockquote.displayName = "Typography.Blockquote";

/**
 * Code — inline code snippet
 */
const Code = React.forwardRef<HTMLElement, TextProps<"code">>(
  ({ as: Tag = "code", className, ...props }, ref) => (
    <Tag
      ref={ref}
      className={cn(
        "bg-muted relative rounded px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold",
        className
      )}
      {...props}
    />
  )
);
Code.displayName = "Typography.Code";

/**
 * Pre — code block (multi-line)
 */
const Pre = React.forwardRef<HTMLPreElement, TextProps<"pre">>(
  ({ as: Tag = "pre", className, ...props }, ref) => (
    <Tag
      ref={ref}
      className={cn(
        "bg-muted overflow-x-auto rounded-lg p-4 font-mono text-sm leading-6",
        className
      )}
      {...props}
    />
  )
);
Pre.displayName = "Typography.Pre";

/**
 * List — unordered list
 * base:14 sm:16
 */
const List = React.forwardRef<HTMLUListElement, TextProps<"ul">>(
  ({ as: Tag = "ul", className, ...props }, ref) => (
    <Tag
      ref={ref}
      className={cn(
        "my-6 ml-6 list-disc text-sm sm:text-base [&>li]:mt-2",
        className
      )}
      {...props}
    />
  )
);
List.displayName = "Typography.List";

/**
 * OrderedList — ordered list
 * base:14 sm:16
 */
const OrderedList = React.forwardRef<HTMLOListElement, TextProps<"ol">>(
  ({ as: Tag = "ol", className, ...props }, ref) => (
    <Tag
      ref={ref}
      className={cn(
        "my-6 ml-6 list-decimal text-sm sm:text-base [&>li]:mt-2",
        className
      )}
      {...props}
    />
  )
);
OrderedList.displayName = "Typography.OrderedList";

// --- Compound export ---
const Typography = {
  Display,
  H1,
  H2,
  H3,
  H4,
  H5,
  H6,
  P,
  Lead,
  Large,
  Small,
  Muted,
  Caption,
  Label,
  Overline,
  Blockquote,
  Code,
  Pre,
  List,
  OrderedList,
};

export {
  Blockquote,
  Caption,
  Code,
  Display,
  H1,
  H2,
  H3,
  H4,
  H5,
  H6,
  Label,
  Large,
  Lead,
  List,
  Muted,
  OrderedList,
  Overline,
  P,
  Pre,
  Small,
  Typography,
};
export type { TextProps };
