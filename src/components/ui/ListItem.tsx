import React from "react";

interface ListItemProps {
    onClick?: () => void;
    avatarChar?: string;
    children: React.ReactNode;
    className?: string;
    rightElement?: React.ReactNode;
    selected?: boolean;
    disabled?: boolean;
    roundAvatar?: boolean;
}

const ListItem: React.FC<ListItemProps> = ({ onClick, avatarChar, children, className = "", rightElement, selected = false, disabled = false, roundAvatar = false }) => {
    const hasBg = className.includes("bg-");
    const bgClass = hasBg ? "" : selected ? "bg-primary-soft" : "bg-white hover:bg-surface-subtle active:bg-primary-soft";

    return (
        <button
            onClick={onClick}
            disabled={disabled}
            className={`w-full text-left px-3 py-2 transition-colors duration-150 ease-out flex items-center gap-3 border-b border-line last:border-b-0 focus:outline-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${bgClass} ${className}`}
        >
            {avatarChar !== undefined && (
                <div className={`w-9 h-9 ${roundAvatar ? "rounded-full" : "rounded"} bg-primary-soft flex items-center justify-center shrink-0 text-primary font-semibold text-[length:var(--font-size-h4)]`}>
                    {avatarChar || "?"}
                </div>
            )}
            <div className="flex-1 min-w-0">
                {children}
            </div>
            {rightElement}
        </button>
    );
};

export default ListItem;
