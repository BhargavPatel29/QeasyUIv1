import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { ChevronDown, Check, type LucideIcon } from "lucide-react";
import { type ColorName, fillColors, outlineColors, solidColors } from "@/utils/colors";
import { useMountTransition } from "@/hooks/useMountTransition";

export type BadgeVariant = "success" | "warning" | "danger" | "info" | "default" | "secondary" | "error" | "primary" | "dark";

export interface BadgeOption {
    label: string;
    value?: string;
    variant?: BadgeVariant;
    icon?: LucideIcon;
    disabled?: boolean;
}

export type DynamicOptions =
    | (string | BadgeOption | any)[]
    | ((currentValue?: string) => (string | BadgeOption | any)[]);

export interface BadgeProps {
    children: React.ReactNode;
    variant?: BadgeVariant;
    className?: string;
    icon?: any;
    // Interactive dropdown props
    options?: DynamicOptions;
    onSelect?: (value: string, option?: any) => void;
    disabled?: boolean;
    dropdownWidth?: string;
    // Dynamic mapping props
    valueKey?: string;
    labelKey?: string;
    variantKey?: string;
    getOptionLabel?: (opt: any) => string;
    getOptionValue?: (opt: any) => string;
    getOptionVariant?: (opt: any) => BadgeVariant;
    getOptionDisabled?: (opt: any) => boolean;
    statusMap?: Record<string, BadgeVariant>;
    appearance?: "soft" | "solid" | "outline";
    size?: "md" | "lg";
    pill?: boolean;
    dot?: boolean; // Small color dot before the text
}

const styles: Record<BadgeVariant, string> = {
    success:   "bg-success-soft text-success-text border-success-border",
    warning:   "bg-warning-soft text-warning-text border-warning-soft-border",
    danger:    "bg-danger-soft text-danger-text border-danger-border",
    info:      "bg-primary-soft text-primary border-primary-border",
    default:   "bg-surface-muted text-ink-secondary border-line",
    secondary: "bg-surface-muted text-ink-secondary border-line",
    error:     "bg-danger-soft text-danger-text border-danger-border",
    primary:   "bg-primary-soft text-primary border-primary-border",
    dark:      "bg-surface-dark-soft text-ink border-line-dark",
};

const dotColors: Record<BadgeVariant, string> = {
    success:   "bg-success-text",
    warning:   "bg-warning-text",
    danger:    "bg-danger",
    info:      "bg-primary",
    default:   "bg-secondary",
    secondary: "bg-secondary",
    error:     "bg-danger",
    primary:   "bg-primary",
    dark:      "bg-surface-dark",
};

const badgeSizes = {
    md: "px-2 text-[length:var(--font-size-2xs)] leading-[17px]",
    lg: "px-2.5 text-[length:var(--font-size-base)] leading-[22px]",
};

const defaultStatusMap: Record<string, BadgeVariant> = {
    Active:        "success",
    Inactive:      "default",
    Draft:         "default",
    Sent:          "info",
    Accepted:      "success",
    Approved:      "success",
    Rejected:      "error",
    Completed:     "success",
    Closed:        "default",
    Pending:       "warning",
    "In Progress": "warning",
    Open:          "info",
    Won:           "success",
    Lost:          "error",
    Hot:           "danger",
    Warm:          "warning",
    Cold:          "info",
};

const Badge: React.FC<BadgeProps> = ({
    children,
    variant,
    className = "",
    icon: Icon,
    options,
    onSelect,
    disabled = false,
    dropdownWidth = "w-max min-w-[110px]",
    valueKey = "value",
    labelKey = "label",
    variantKey = "variant",
    getOptionLabel,
    getOptionValue,
    getOptionVariant,
    getOptionDisabled,
    statusMap,
    appearance = "soft",
    size = "md",
    pill = false,
    dot = false,
}) => {
    const currentValue = typeof children === "string" ? children : undefined;
    const combinedStatusMap = { ...defaultStatusMap, ...statusMap };

    // Auto-resolve variant if children is a string status and variant wasn't explicitly given
    const resolvedVariant: BadgeVariant =
        variant ||
        (typeof children === "string" && (combinedStatusMap[children] || defaultStatusMap[children])) ||
        "default";

    // Resolve dynamic options (function or array)
    const resolvedOptions = React.useMemo(() => {
        if (!options) return [];
        if (typeof options === "function") {
            return options(currentValue) || [];
        }
        return options;
    }, [options, currentValue]);

    const [isOpen, setIsOpen] = useState(false);
    const [dropdownPos, setDropdownPos] = useState<{ top: number; left: number; showAbove: boolean } | null>(null);
    const badgeRef = useRef<HTMLButtonElement | HTMLSpanElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const { mounted, active } = useMountTransition(isOpen);

    const isInteractive = Boolean(resolvedOptions && resolvedOptions.length > 0 && onSelect && !disabled);

    const handleToggle = (e: React.MouseEvent) => {
        if (!isInteractive) return;
        e.stopPropagation();

        if (!isOpen && badgeRef.current) {
            const rect = badgeRef.current.getBoundingClientRect();
            const itemHeight = 32;
            const estHeight = (resolvedOptions?.length || 4) * itemHeight + 2;
            const spaceBelow = window.innerHeight - rect.bottom;
            const showAbove = spaceBelow < estHeight && rect.top > estHeight;

            const desiredLeft = rect.left;
            const clampedLeft = Math.max(8, Math.min(window.innerWidth - 180, desiredLeft));

            setDropdownPos({
                top: showAbove ? rect.top - estHeight - 4 : rect.bottom + 4,
                left: clampedLeft,
                showAbove,
            });
        }
        setIsOpen(!isOpen);
    };

    useEffect(() => {
        if (!isOpen) return;

        const handleClickOutside = (e: MouseEvent) => {
            const target = e.target as Node;
            if (
                (badgeRef.current && badgeRef.current.contains(target)) ||
                (dropdownRef.current && dropdownRef.current.contains(target))
            ) {
                return;
            }
            setIsOpen(false);
        };
        const handleScroll = (e: Event) => {
            if (dropdownRef.current && dropdownRef.current.contains(e.target as Node)) {
                return;
            }
            setIsOpen(false);
        };

        document.addEventListener("mousedown", handleClickOutside);
        window.addEventListener("scroll", handleScroll, true);
        window.addEventListener("resize", handleScroll);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            window.removeEventListener("scroll", handleScroll, true);
            window.removeEventListener("resize", handleScroll);
        };
    }, [isOpen]);

    const colorName: ColorName =
        resolvedVariant === "error" ? "danger" : resolvedVariant === "default" ? "secondary" : resolvedVariant;
    const colorClass = { soft: styles[resolvedVariant], solid: solidColors[colorName], outline: outlineColors[colorName] }[appearance];
    const baseClass = `inline-flex items-center gap-1.5 ${badgeSizes[size]} ${pill ? "rounded-full" : "rounded"} font-semibold border whitespace-nowrap select-none ${colorClass} ${className}`;
    const dotElement = dot && (
        <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${appearance === "solid" ? "bg-current" : fillColors[colorName]}`} />
    );

    if (!options || !onSelect) {
        return (
            <span ref={badgeRef as React.RefObject<HTMLSpanElement>} className={baseClass}>
                {dotElement}
                {Icon && <Icon size={12} />}
                {children}
            </span>
        );
    }

    return (
        <div className="relative inline-flex items-center justify-center">
            <button
                ref={badgeRef as React.RefObject<HTMLButtonElement>}
                type="button"
                onClick={handleToggle}
                disabled={disabled}
                className={`${baseClass} transition-all ${
                    disabled
                        ? "cursor-default opacity-80"
                        : "cursor-pointer hover:opacity-90"
                }`}
            >
                {dotElement}
                {Icon && <Icon size={12} />}
                <span>{children}</span>
                {!disabled && (
                    <ChevronDown
                        size={15}
                        className={`opacity-70 transition-transform duration-150 ${isOpen ? "rotate-180" : ""}`}
                    />
                )}
            </button>

            {mounted && dropdownPos && createPortal(
                <div
                    ref={dropdownRef}
                    className={`fixed z-[9999] bg-white border border-line rounded-dropdown shadow-sm ${dropdownWidth} flex flex-col overflow-hidden normal-case transition-all duration-150 ease-out transform ${
                        dropdownPos.showAbove ? "origin-bottom" : "origin-top"
                    } ${
                        active
                            ? "opacity-100 scale-100 translate-y-0"
                            : `opacity-0 scale-95 ${dropdownPos.showAbove ? "translate-y-1" : "-translate-y-1"} pointer-events-none`
                    }`}
                    style={{ top: `${dropdownPos.top}px`, left: `${dropdownPos.left}px` }}
                    onClick={(e) => e.stopPropagation()}
                    onMouseDown={(e) => e.stopPropagation()}
                >
                    {resolvedOptions.map((opt, idx) => {
                        let optLabel = "";
                        let optVal = "";
                        let optVariant: BadgeVariant = "default";
                        let isOptDisabled = false;
                        let rawOpt = opt;

                        if (typeof opt === "string") {
                            optLabel = opt;
                            optVal = opt;
                            optVariant = combinedStatusMap[opt] || "default";
                        } else if (typeof opt === "object" && opt !== null) {
                            optLabel = getOptionLabel
                                ? getOptionLabel(opt)
                                : (opt[labelKey] ?? opt.label ?? opt.name ?? opt.title ?? String(opt));

                            const rawVal = getOptionValue
                                ? getOptionValue(opt)
                                : (opt[valueKey] ?? opt.value ?? optLabel);
                            optVal = String(rawVal);

                            optVariant = getOptionVariant
                                ? getOptionVariant(opt)
                                : (opt[variantKey] ?? opt.variant ?? combinedStatusMap[optLabel] ?? combinedStatusMap[optVal] ?? "default");

                            isOptDisabled = getOptionDisabled
                                ? getOptionDisabled(opt)
                                : Boolean(opt.disabled);
                        }

                        const isSelected = currentValue !== undefined && optVal.toLowerCase() === currentValue.toLowerCase();

                        return (
                            <button
                                key={idx}
                                type="button"
                                disabled={isOptDisabled}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setIsOpen(false);
                                    if (!isSelected) {
                                        onSelect(optVal, rawOpt);
                                    }
                                }}
                                className={`w-full text-left p-2 text-[length:var(--font-size-sm)] flex items-center justify-between gap-2 whitespace-nowrap transition-colors border-b border-line/70 last:border-b-0 disabled:opacity-40 disabled:hover:bg-transparent cursor-pointer ${
                                    isSelected ? "font-semibold text-primary bg-primary-soft" : "text-ink hover:bg-dropdown-hover hover:text-primary"
                                }`}
                            >
                                <span className="flex items-center gap-2 whitespace-nowrap leading-tight">
                                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotColors[optVariant] || "bg-secondary"}`} />
                                    <span>{optLabel}</span>
                                </span>
                                {isSelected && <Check size={14} className="text-primary shrink-0 ml-1" />}
                            </button>
                        );
                    })}
                </div>,
                document.body
            )}
        </div>
    );
};

export { Badge };
export default Badge;
