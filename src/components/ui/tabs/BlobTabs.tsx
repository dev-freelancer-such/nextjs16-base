"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";
import "./BlobTabs.css";

export interface BlobTabItem {
  value: string;
  icon: React.ReactNode;
}

export interface BlobTabsProps {
  items: BlobTabItem[];
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  className?: string;
}

export function BlobTabs({
  items,
  defaultValue,
  value: controlledValue,
  onValueChange,
  className,
}: BlobTabsProps) {
  const [internalValue, setInternalValue] = useState(
    defaultValue ?? items[0]?.value ?? ""
  );

  const active = controlledValue ?? internalValue;
  const activeIndex = items.findIndex((item) => item.value === active);
  const n = items.length;

  function handleChange(val: string) {
    if (controlledValue === undefined) setInternalValue(val);
    onValueChange?.(val);
  }

  /** Center of tab i as a percentage of container width */
  const centerPct = (i: number) => `${((i + 0.5) / n) * 100}%`;

  return (
    <div className={cn("blob-tabs", className)}>
      {items.map((item, _i) => (
        <button
          key={item.value}
          type="button"
          role="tab"
          aria-selected={active === item.value}
          onClick={() => handleChange(item.value)}
          style={{ flex: `0 0 ${100 / n}%` }}
          className="blob-tab-trigger"
        >
          <span
            className={cn(
              "blob-tab-icon",
              active === item.value && "blob-tab-icon--active"
            )}
          >
            {item.icon}
          </span>
        </button>
      ))}

      {/* Circle sits outside the gooey filter so it stays crisp */}
      <div
        className="blob-circle"
        style={{ left: `calc(${centerPct(activeIndex)} - 30px)` }}
      />

      {/* Gooey layer: contrast wrapper → blurred black bar → gradient indicator */}
      <div className="blob-content">
        <div className="blob-bar">
          <span
            className="blob-indicator"
            style={{ left: `calc(${centerPct(activeIndex)} - 35px)` }}
          />
        </div>
      </div>
    </div>
  );
}
