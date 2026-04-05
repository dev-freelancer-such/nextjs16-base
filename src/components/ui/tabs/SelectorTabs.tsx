"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";
import "./SelectorTabs.css";

export interface SelectorTabItem {
  value: string;
  label: string;
  icon: React.ReactNode;
  /** Active color, e.g. "#39a1f4" */
  color: string;
}

export interface SelectorTabsProps {
  items: SelectorTabItem[];
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  className?: string;
}

// content-box: 95px content + 19px border × 2 = 133px total
// bottom: 38px → center from nav top = 120 - 38 - 133/2 = 15.5px
const SELECTOR_TOTAL = 133;
const SELECTOR_HALF = SELECTOR_TOTAL / 2; // 66.5
const SELECTOR_CENTER_TOP = 120 - 38 - SELECTOR_TOTAL / 2; // 15.5px

export function SelectorTabs({
  items,
  defaultValue,
  value: controlledValue,
  onValueChange,
  className,
}: SelectorTabsProps) {
  const [internal, setInternal] = useState(
    defaultValue ?? items[0]?.value ?? ""
  );

  const active = controlledValue ?? internal;
  const activeIndex = items.findIndex((item) => item.value === active);
  const activeItem = items[activeIndex];

  const navRef = useRef<HTMLElement>(null);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [selectorLeft, setSelectorLeft] = useState<number | null>(null);

  useEffect(() => {
    const btn = btnRefs.current[activeIndex];
    const nav = navRef.current;
    if (!btn || !nav) return;
    const navRect = nav.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    const center = btnRect.left - navRect.left + btnRect.width / 2;
    setSelectorLeft(center - SELECTOR_HALF);
  }, [activeIndex]);

  function handleChange(val: string) {
    if (controlledValue === undefined) setInternal(val);
    onValueChange?.(val);
  }

  return (
    <nav ref={navRef} className={cn("sel-tabs", className)}>
      {items.map((item, i) => (
        <button
          key={item.value}
          ref={(el) => {
            btnRefs.current[i] = el;
          }}
          type="button"
          role="tab"
          aria-selected={active === item.value}
          onClick={() => handleChange(item.value)}
          className={cn(
            "sel-tab-item",
            active === item.value && "sel-tab-item--active"
          )}
          style={{ "--sel": item.color } as React.CSSProperties}
        >
          {/* Inactive icon only — active icon is rendered on the selector below */}
          {active !== item.value && (
            <span className="sel-tab-icon">{item.icon}</span>
          )}
          <span className="sel-tab-label">{item.label}</span>
        </button>
      ))}

      {/* Active icon — absolutely positioned to exact selector center, independent of button height */}
      {selectorLeft !== null && activeItem && (
        <span
          className="sel-tab-icon sel-tab-icon--active"
          style={
            {
              left: `${selectorLeft + SELECTOR_HALF}px`,
              top: `${SELECTOR_CENTER_TOP}px`,
              "--sel": activeItem.color,
            } as React.CSSProperties
          }
        >
          {activeItem.icon}
        </span>
      )}

      <div
        className="sel-selector"
        style={
          {
            left: selectorLeft !== null ? `${selectorLeft}px` : undefined,
            "--hole": activeItem?.color ?? "#2196f3",
          } as React.CSSProperties
        }
      />
    </nav>
  );
}
