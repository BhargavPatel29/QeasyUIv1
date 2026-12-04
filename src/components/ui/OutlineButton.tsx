import React from "react";
import { type LucideIcon } from "lucide-react";
import { type ColorName, outlineColors } from "@/utils/colors";

interface OutlineButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    icon?: LucideIcon;
    iconSize?: number;
    fullWidth?: boolean;
    variant?: ColorName; // Without it: light blue border
    dashed?: boolean;
    pill?: boolean;
    size?: "sm" | "md" | "lg";
}

const OutlineButton: React.FC<OutlineButtonProps> = ({ children, icon: Icon, iconSize = 14, fullWidth = true, variant, dashed = false, pill = false, size = "md", className = "", ...props }) => {
    const sizes = {
        sm: "h-7 px-3 text-[length:var(--font-size-sm)]",
        md: "h-[30px] px-4 text-[length:var(--font-size-base)]",
        lg: "h-10 px-5 text-[length:var(--font-size-md)]",
    };

    return (
        <button
            className={`
                ${fullWidth ? "w-full" : ""} 
                ${sizes[size]} flex items-center justify-center gap-2 font-semibold cursor-pointer select-none border
                enabled:active:scale-[0.98]
                disabled:opacity-45 disabled:saturate-50 disabled:cursor-not-allowed
                ${variant ? `${outlineColors[variant]} enabled:hover:bg-surface-subtle enabled:active:bg-surface-muted` : "text-primary border-primary/20 enabled:hover:bg-primary/5 enabled:active:bg-primary/10"}
                ${dashed ? "border-dashed" : ""} ${pill ? "rounded-full" : "rounded"}
                transition-all duration-150 ease-out
                ${className}
            `}
            {...props}
        >
            {Icon && <Icon size={iconSize} />}
            {children}
        </button>
    );
};

export default OutlineButton;

