import React from "react";
import { Plus, type LucideIcon } from "lucide-react";

export interface FloatingButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "danger" | "success" | "warning" | "info" | "dark";
    icon?: LucideIcon | null;
    text?: string | null;
    className?: string;
}

const FloatingButton: React.FC<FloatingButtonProps> = ({
    variant = "primary",
    icon: Icon = Plus,
    text = "",
    className = "",
    disabled,
    ...props
}) => {
    const baseStyles =
        "absolute bottom-6 right-6 z-20 shadow-lg hover:shadow-xl flex items-center justify-center transition-all duration-150 ease-out cursor-pointer select-none disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "bg-[#155fb5] hover:bg-[#104d94] text-white border border-transparent",
        success: "bg-[#17753a] hover:bg-[#17753a]/90 text-white border border-transparent",
        secondary: "bg-white text-[#2b3d50] border border-[#adbdcc] hover:bg-[#f6f9fb] hover:text-[#1f2d3d]",
        warning: "bg-[#f5c518] hover:bg-[#e3b40c] text-[#3d2f00] border border-transparent",
        info: "bg-[#0e7490] hover:bg-[#0b5f76] text-white border border-transparent",
        dark: "bg-[#1f2d3d] hover:bg-[#131d28] text-white border border-transparent",
        danger: "bg-[#c5202b] text-white hover:bg-[#a51a24] border border-transparent",
    };

    // If text is provided and not empty, render as a pill (extended FAB), otherwise render as a perfect circle.
    const isPill = text && text.trim().length > 0;
    const shapeStyles = isPill
        ? "h-12 px-4 rounded gap-2 text-[14px] font-semibold"
        : "w-12 h-12 rounded-full";

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${shapeStyles} ${className}`}
            disabled={disabled}
            {...props}
        >
            {Icon && <Icon size={isPill ? 18 : 22} strokeWidth={2.5} />}
            {isPill && <span className="mr-1">{text}</span>}
        </button>
    );
};

export default FloatingButton;
