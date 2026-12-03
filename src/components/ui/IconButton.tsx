import React from "react";
import { type LucideIcon } from "lucide-react";
import { outlineColors, solidColors } from "@/utils/colors";

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    icon: LucideIcon;
    variant?: "primary" | "success" | "warning" | "danger" | "info" | "secondary" | "dark";
    appearance?: "soft" | "solid" | "outline" | "text";
    pill?: boolean; // Round button
    size?: "sm" | "md" | "lg";
    loading?: boolean;
}

const IconButton: React.FC<IconButtonProps> = ({
    icon: Icon,
    variant = "secondary",
    appearance = "soft",
    pill = false,
    size = "md",
    loading = false,
    className = "",
    disabled,
    ...props
}) => {
    const baseStyles = "inline-flex items-center justify-center transition-all duration-150 ease-out border shrink-0 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#155fb5]/20 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none";

    const variants = {
        primary: "text-[#155fb5] bg-[#e8f1fb] border-[#b9d3f0] hover:bg-[#b9d3f0]",
        dark: "text-[#1f2d3d] bg-[#e4e8ec] border-[#c3cbd3] hover:bg-[#c3cbd3]",
        success: "text-[#17753a] bg-[#e7f6ec] border-[#b9dfc5] hover:bg-[#b9dfc5]",
        warning: "text-[#8a5e00] bg-[#fdf6e3] border-[#ecd9a8] hover:bg-[#ecd9a8]",
        danger: "text-[#c5202b] bg-[#fdeeee] border-[#f0c4c7] hover:bg-[#f0c4c7]",
        info: "text-[#155fb5] bg-[#e8f1fb] border-[#b9d3f0] hover:bg-[#b9d3f0]",
        secondary: "text-[#5c6f82] bg-[#f6f9fb] border-[#c3cfda] hover:bg-[#c3cfda] hover:text-[#1f2d3d]",
    };

    const appearances = {
        soft: variants[variant],
        solid: `${solidColors[variant]} hover:opacity-90`,
        outline: `${outlineColors[variant]} hover:bg-[#f6f9fb]`,
        text: `${outlineColors[variant]} border-transparent! shadow-none! hover:bg-[#eef3f8]`,
    };

    const sizes = {
        sm: "h-7 w-7 p-1.5",
        md: "h-[30px] w-[30px] p-1.5",
        lg: "h-11 w-11 p-2",
    };

    const iconSizes = {
        sm: 14,
        md: 16,
        lg: 20,
    };

    return (
        <button
            className={`${baseStyles} ${pill ? "rounded-full" : "rounded"} ${appearances[appearance]} ${sizes[size]} ${className}`}
            disabled={disabled || loading}
            {...props}
        >
            {loading ? (
                <div className="border-2 border-current border-t-transparent rounded-full animate-spin h-3.5 w-3.5" />
            ) : (
                <Icon size={iconSizes[size]} strokeWidth={2} />
            )}
        </button>
    );
};

export default IconButton;
