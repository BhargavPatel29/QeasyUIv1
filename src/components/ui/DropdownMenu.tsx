import React, { useState, useRef, useEffect } from "react";
import { useMountTransition } from "@/hooks/useMountTransition";
import { type LucideIcon } from "lucide-react";

export interface DropdownMenuItem {
    label: string;
    icon?: LucideIcon;
    onClick: () => void;
    variant?: "default" | "danger" | "success";
    disabled?: boolean;
    divider?: boolean; // Kept for old usages; every item already has a line between rows
}

interface DropdownMenuProps {
    trigger: React.ReactNode;
    items: DropdownMenuItem[];
    align?: "left" | "right";
    className?: string;
}

const DropdownMenu: React.FC<DropdownMenuProps> = ({ trigger, items, align = "right", className = "" }) => {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    const { mounted, active } = useMountTransition(isOpen);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [isOpen]);

    return (
        <div className={`relative inline-block text-left ${className}`} ref={menuRef}>
            <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
                {trigger}
            </div>

            {mounted && (
                <>
                    <div
                        className={`fixed inset-0 z-[49] transition-opacity duration-150 ease-out ${
                            active ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                        }`}
                        onClick={(e) => {
                            e.stopPropagation();
                            setIsOpen(false);
                        }}
                    />
                    <div
                        className={`absolute ${align === 'right' ? 'right-0 origin-top-right' : 'left-0 origin-top-left'} mt-1 w-fit min-w-36 max-w-48 bg-white border border-line rounded-dropdown shadow-sm z-50 overflow-hidden transition-all duration-150 ease-out transform select-none ${
                            active
                                ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
                                : 'opacity-0 scale-95 -translate-y-1 pointer-events-none'
                        }`}
                    >
                        {items.map((item, index) => (
                            <button
                                key={index}
                                type="button"
                                disabled={item.disabled}
                                className={`w-full flex items-center gap-2 p-2 text-left text-[length:var(--font-size-base)] font-medium transition-colors border-b border-line/70 last:border-b-0 disabled:opacity-50 disabled:cursor-not-allowed
                                    ${item.variant === 'success' ? 'text-success-text hover:bg-dropdown-hover' : item.variant === 'danger' ? 'text-danger hover:bg-dropdown-hover' : 'text-ink hover:bg-dropdown-hover hover:text-primary'}
                                `}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    item.onClick();
                                    setIsOpen(false);
                                }}
                            >
                                {item.icon && <item.icon size={14} className={`shrink-0 ${item.variant === 'danger' ? 'text-danger' : 'text-ink-muted'}`} />}
                                <span className="truncate leading-tight">{item.label}</span>
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default DropdownMenu;
