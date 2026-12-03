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
        sm: "h-7 px-3 text-[12px]",
        md: "h-[30px] px-4 text-[13px]",
        lg: "h-10 px-5 text-[14px]",
    };

    return (
        <button
            className={`
                ${fullWidth ? "w-full" : ""} 
                ${sizes[size]} flex items-center justify-center gap-2 font-semibold cursor-pointer border
                disabled:opacity-50 disabled:cursor-not-allowed
                ${variant ? `${outlineColors[variant]} hover:bg-[#f6f9fb]` : "text-[#155fb5] border-[#155fb5]/20 hover:bg-[#155fb5]/5"}
                ${dashed ? "border-dashed" : ""} ${pill ? "rounded-full" : "rounded"}
                transition-all 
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

