import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { useMountTransition } from "@/hooks/useMountTransition";

interface TooltipProps {
  children: React.ReactNode;
  content: React.ReactNode;
  position?: "top" | "bottom" | "left" | "right";
  className?: string;
  tooltipClassName?: string;
  style?: React.CSSProperties;
  color?: "dark" | "light" | "primary" | "success" | "danger";
}

export const Tooltip: React.FC<TooltipProps> = ({
  children,
  content,
  position = "top",
  className = "",
  tooltipClassName = "",
  style,
  color = "dark",
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0, width: 0, height: 0 });
  const triggerRef = useRef<HTMLDivElement>(null);
  const { mounted, active } = useMountTransition(isVisible);

  const updateCoords = () => {
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setCoords({
        top: rect.top + window.scrollY,
        left: rect.left + window.scrollX,
        width: rect.width,
        height: rect.height,
      });
    }
  };

  useEffect(() => {
    if (isVisible) {
      updateCoords();
      window.addEventListener('scroll', updateCoords, true);
      window.addEventListener('resize', updateCoords);
    }
    return () => {
      window.removeEventListener('scroll', updateCoords, true);
      window.removeEventListener('resize', updateCoords);
    };
  }, [isVisible]);

  const getPositionStyles = () => {
    const gap = 8;
    switch (position) {
      case "bottom":
        return {
          top: coords.top + coords.height + gap,
          left: coords.left + coords.width / 2,
          transform: "translateX(-50%)",
        };
      case "left":
        return {
          top: coords.top + coords.height / 2,
          left: coords.left - gap,
          transform: "translate(-100%, -50%)",
        };
      case "right":
        return {
          top: coords.top + coords.height / 2,
          left: coords.left + coords.width + gap,
          transform: "translateY(-50%)",
        };
      default: // top
        return {
          top: coords.top - gap,
          left: coords.left + coords.width / 2,
          transform: "translate(-50%, -100%)",
        };
    }
  };

  const colors = {
    dark: "bg-surface-dark/95 text-white",
    light: "bg-white text-ink border border-line",
    primary: "bg-primary text-white",
    success: "bg-success text-white",
    danger: "bg-danger text-white",
  };

  const arrowColors = {
    dark: "bg-surface-dark/90",
    light: "bg-white",
    primary: "bg-primary",
    success: "bg-success",
    danger: "bg-danger",
  };

  const arrowClasses = {
    top: "top-full left-1/2 -translate-x-1/2 -translate-y-1/2",
    bottom: "bottom-full left-1/2 -translate-x-1/2 translate-y-1/2",
    left: "left-full top-1/2 -translate-x-1/2 -translate-y-1/2",
    right: "right-full top-1/2 translate-x-1/2 -translate-y-1/2",
  };

  // Same popup animation as dropdowns: grows from the trigger side and slides 4px away from it
  const motionClasses = {
    top: { origin: "origin-bottom", from: "translate-y-1" },
    bottom: { origin: "origin-top", from: "-translate-y-1" },
    left: { origin: "origin-right", from: "translate-x-1" },
    right: { origin: "origin-left", from: "-translate-x-1" },
  };

  const handleMouseEnter = () => {
    updateCoords();
    setIsVisible(true);
  };

  return (
    <>
      <div
        ref={triggerRef}
        className={`inline-flex items-center ${className}`}
        style={style}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={() => setIsVisible(false)}
      >
        {children}
      </div>
      {mounted && createPortal(
        <div
          className="fixed z-[9999] pointer-events-none"
          style={getPositionStyles()}
        >
          <div className={`relative px-2.5 py-[5px] text-[length:var(--font-size-tooltip)] font-medium ${colors[color]} rounded shadow-sm whitespace-pre-line text-left backdrop-blur-sm transition-all duration-150 ease-out ${motionClasses[position].origin} ${active ? "opacity-100 scale-100 translate-x-0 translate-y-0" : `opacity-0 scale-95 ${motionClasses[position].from}`} ${tooltipClassName}`}>
            {content}
            {/* Arrow */}
            <div className={`absolute w-1.5 h-1.5 ${arrowColors[color]} rotate-45 ${arrowClasses[position]}`} />
          </div>
        </div>,
        document.fullscreenElement || document.body
      )}
    </>
  );
};

export default Tooltip;
