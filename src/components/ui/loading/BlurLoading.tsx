import { cn } from "@/lib/utils";
import "./BlurLoading.css";

export interface BlurLoadingProps {
  /** Text to animate. Defaults to "LOADING" */
  label?: string;
  /** Render as full-screen fixed overlay (default: true) */
  overlay?: boolean;
  className?: string;
}

export function BlurLoading({
  label = "LOADING",
  overlay = true,
  className,
}: BlurLoadingProps) {
  return (
    <div
      className={cn(
        overlay ? "blur-loading-overlay" : "blur-loading-inline",
        className
      )}
    >
      <div className="blur-loading-text">
        {label.split("").map((char, i) => (
          <span key={i} className="blur-loading-letter">
            {char === " " ? "\u00a0" : char}
          </span>
        ))}
      </div>
    </div>
  );
}
