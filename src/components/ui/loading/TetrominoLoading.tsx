import { cn } from "@/lib/utils";
import "./TetrominoLoading.css";

export interface TetrominoLoadingProps {
  /** Render as full-screen fixed overlay (default: true) */
  overlay?: boolean;
  className?: string;
}

export function TetrominoLoading({
  overlay = true,
  className,
}: TetrominoLoadingProps) {
  return (
    <div
      className={cn(
        overlay
          ? "fixed inset-0 z-[9999] flex items-center justify-center bg-black"
          : "flex items-center justify-center",
        className
      )}
    >
      <div className="tetromino-wrap">
        <div className="tetrominos">
          <div className="tetromino box1" />
          <div className="tetromino box2" />
          <div className="tetromino box3" />
          <div className="tetromino box4" />
        </div>
      </div>
    </div>
  );
}
