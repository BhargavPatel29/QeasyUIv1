import React from "react";
import { type LucideIcon } from "lucide-react";

type ButtonColor = "primary" | "secondary" | "success" | "warning" | "danger" | "info" | "dark" | "light";
type ButtonAppearance = "solid" | "gradient" | "soft" | "outline" | "dashed" | "text";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonColor | "ghost" | "link";
    appearance?: ButtonAppearance; // Not used by ghost and link
    icon?: LucideIcon;
    iconPosition?: "left" | "right";
    loading?: boolean;
    size?: "xs" | "sm" | "md" | "lg" | "xl" | "icon";
    pill?: boolean; // Fully round sides
    fullWidth?: boolean;
}

const colorStyles: Record<ButtonAppearance, Record<ButtonColor, string>> = {
    solid: {
        primary: "bg-[#155fb5] text-white hover:bg-[#104d94] border border-[#104d94]",
        secondary: "bg-linear-to-b from-white to-[#f1f5f9] text-[#2b3d50] border border-[#adbdcc] hover:border-[#8fa5ba] hover:to-[#e4ebf2]",
        success: "bg-[#18803a] text-white hover:bg-[#17753a] border border-[#17753a]",
        warning: "bg-[#f5c518] text-[#3d2f00] hover:bg-[#e3b40c] border border-[#d9a906]",
        danger: "bg-[#c5202b] text-white hover:bg-[#a51a24] border border-[#a51a24]",
        info: "bg-[#0e7490] text-white hover:bg-[#0b5f76] border border-[#0b5f76]",
        dark: "bg-[#1f2d3d] text-white hover:bg-[#131d28] border border-[#131d28]",
        light: "bg-[#eef3f8] text-[#2b3d50] hover:bg-[#dde6ee] border border-[#c3cfda]",
    },
    gradient: {
        primary: "bg-linear-to-r from-[#155fb5] to-[#3d8be0] text-white hover:opacity-90 border-none",
        secondary: "bg-linear-to-r from-[#5c6f82] to-[#8fa5ba] text-white hover:opacity-90 border-none",
        success: "bg-linear-to-r from-[#18803a] to-[#35b063] text-white hover:opacity-90 border-none",
        warning: "bg-linear-to-r from-[#f5c518] to-[#f59e0b] text-[#3d2f00] hover:opacity-90 border-none",
        danger: "bg-linear-to-r from-[#c5202b] to-[#e8505b] text-white hover:opacity-90 border-none",
        info: "bg-linear-to-r from-[#0e7490] to-[#22a7c9] text-white hover:opacity-90 border-none",
        dark: "bg-linear-to-r from-[#1f2d3d] to-[#4a5b6c] text-white hover:opacity-90 border-none",
        light: "bg-linear-to-r from-white to-[#dde6ee] text-[#2b3d50] hover:to-[#c3cfda] border border-[#c3cfda]",
    },
    soft: {
        primary: "bg-[#e8f1fb] text-[#155fb5] hover:bg-[#d6e6f8] border border-transparent",
        secondary: "bg-[#eef3f8] text-[#5c6f82] hover:bg-[#dde6ee] border border-transparent",
        success: "bg-[#e7f6ec] text-[#17753a] hover:bg-[#d3eedc] border border-transparent",
        warning: "bg-[#fdf6e3] text-[#8a5e00] hover:bg-[#f9ebc3] border border-transparent",
        danger: "bg-[#fdeeee] text-[#b51d27] hover:bg-[#fadadc] border border-transparent",
        info: "bg-[#e3f5f9] text-[#0e7490] hover:bg-[#cdecf3] border border-transparent",
        dark: "bg-[#e4e8ec] text-[#1f2d3d] hover:bg-[#d3d9df] border border-transparent",
        light: "bg-[#f6f9fb] text-[#516375] hover:bg-[#e8eef4] border border-transparent",
    },
    outline: {
        primary: "bg-white text-[#155fb5] hover:bg-[#e8f1fb] border border-[#155fb5]",
        secondary: "bg-white text-[#5c6f82] hover:bg-[#eef3f8] border border-[#5c6f82]",
        success: "bg-white text-[#17753a] hover:bg-[#e7f6ec] border border-[#18803a]",
        warning: "bg-white text-[#8a5e00] hover:bg-[#fdf6e3] border border-[#f5c518]",
        danger: "bg-white text-[#b51d27] hover:bg-[#fdeeee] border border-[#c5202b]",
        info: "bg-white text-[#0e7490] hover:bg-[#e3f5f9] border border-[#0e7490]",
        dark: "bg-white text-[#1f2d3d] hover:bg-[#e4e8ec] border border-[#1f2d3d]",
        light: "bg-white text-[#516375] hover:bg-[#f6f9fb] border border-[#c3cfda]",
    },
    dashed: {
        primary: "bg-white text-[#155fb5] hover:bg-[#e8f1fb] border border-dashed border-[#155fb5]",
        secondary: "bg-white text-[#5c6f82] hover:bg-[#eef3f8] border border-dashed border-[#5c6f82]",
        success: "bg-white text-[#17753a] hover:bg-[#e7f6ec] border border-dashed border-[#18803a]",
        warning: "bg-white text-[#8a5e00] hover:bg-[#fdf6e3] border border-dashed border-[#f5c518]",
        danger: "bg-white text-[#b51d27] hover:bg-[#fdeeee] border border-dashed border-[#c5202b]",
        info: "bg-white text-[#0e7490] hover:bg-[#e3f5f9] border border-dashed border-[#0e7490]",
        dark: "bg-white text-[#1f2d3d] hover:bg-[#e4e8ec] border border-dashed border-[#1f2d3d]",
        light: "bg-white text-[#516375] hover:bg-[#f6f9fb] border border-dashed border-[#c3cfda]",
    },
    text: {
        primary: "bg-transparent text-[#155fb5] hover:bg-[#e8f1fb] border border-transparent",
        secondary: "bg-transparent text-[#5c6f82] hover:bg-[#eef3f8] border border-transparent",
        success: "bg-transparent text-[#17753a] hover:bg-[#e7f6ec] border border-transparent",
        warning: "bg-transparent text-[#8a5e00] hover:bg-[#fdf6e3] border border-transparent",
        danger: "bg-transparent text-[#b51d27] hover:bg-[#fdeeee] border border-transparent",
        info: "bg-transparent text-[#0e7490] hover:bg-[#e3f5f9] border border-transparent",
        dark: "bg-transparent text-[#1f2d3d] hover:bg-[#e4e8ec] border border-transparent",
        light: "bg-transparent text-[#516375] hover:bg-[#f6f9fb] border border-transparent",
    },
};

const plainStyles = {
    ghost: "bg-transparent text-[#5c6f82] hover:bg-[#eef3f8] hover:text-[#1f2d3d] border-none",
    link: "bg-transparent text-[#155fb5] hover:underline border-none",
};

const raisedAppearances: ButtonAppearance[] = ["solid", "gradient"];

const Button: React.FC<ButtonProps> = ({
    children,
    variant = "primary",
    appearance = "solid",
    icon: Icon,
    iconPosition = "left",
    className = "",
    loading,
    disabled,
    size = "md",
    pill = false,
    fullWidth = false,
    ...props
}) => {
    const baseStyles =
        "inline-flex items-center justify-center font-semibold transition-colors whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none";

    const isPlain = variant === "ghost" || variant === "link";
    const colorStyle = isPlain ? plainStyles[variant] : colorStyles[appearance][variant];
    const shadowStyle = !isPlain && raisedAppearances.includes(appearance) ? "shadow-[0_1px_1px_rgba(31,45,61,0.08)]" : "";

    const sizes = {
        xs: "h-6 px-2 text-[11px] gap-1",
        sm: "h-7 px-2.5 text-[12px] gap-1.5",
        md: "h-[30px] px-3.5 text-[13px] gap-1.5",
        lg: "h-10 px-5 text-[14px] gap-2",
        xl: "h-12 px-6 text-[15px] gap-2",
        icon: "h-[30px] w-[30px] p-0 text-[13px]",
    };

    return (
        <button
            className={`${baseStyles} ${pill ? "rounded-full" : "rounded"} ${shadowStyle} ${colorStyle} ${sizes[size]} ${fullWidth ? "w-full" : ""} ${className}`}
            disabled={disabled || loading}
            {...props}
        >
            {loading ? (
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            ) : (
                <>
                    {Icon && iconPosition === "left" && <Icon size={16} strokeWidth={2.5} />}
                    {children}
                    {Icon && iconPosition === "right" && <Icon size={16} strokeWidth={2.5} />}
                </>
            )}
        </button>
    );
};

export default Button;
