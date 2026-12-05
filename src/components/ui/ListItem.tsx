import React from "react";
import { fillColors, type ColorName } from "@/utils/colors";

interface ListItemProps {
    onClick?: () => void;
    avatarChar?: string;
    children: React.ReactNode;
    className?: string;
    rightElement?: React.ReactNode;
    selected?: boolean;
    disabled?: boolean;
    roundAvatar?: boolean;
    accent?: boolean;
    variant?: ColorName;
}

const ListItem: React.FC<ListItemProps> = ({
    onClick,
    avatarChar,
    children,
    className = "",
    rightElement,
    selected = false,
    disabled = false,
    roundAvatar = false,
    accent = false,
    variant = "primary",
}) => {
    const hasBg = className.includes("bg-");
    const bgClass = hasBg ? "" : selected ? "bg-primary-soft" : "bg-white hover:bg-surface-subtle active:bg-primary-soft";

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`relative w-full text-left ${accent ? "pl-3.5 pr-2.5" : "px-2.5"} py-1.5 transition-colors duration-150 ease-out flex items-center gap-2.5 border-b border-line last:border-b-0 focus:outline-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${bgClass} ${className}`}
        >
            {accent && <span className={`absolute inset-y-1.5 left-1 w-[3px] rounded-full ${fillColors[variant]}`} />}
            {avatarChar !== undefined && (
                <div className={`w-8 h-8 ${roundAvatar ? "rounded-full" : "rounded"} bg-primary-soft flex items-center justify-center shrink-0 text-primary font-semibold text-[length:var(--font-size-md)]`}>
                    {avatarChar || "?"}
                </div>
            )}
            <div className="flex-1 min-w-0 leading-tight">
                {children}
            </div>
            {rightElement}
        </button>
    );
};

export default ListItem;
