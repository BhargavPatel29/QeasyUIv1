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
    size?: "sm" | "md" | "lg";
    pill?: boolean;
    dot?: boolean; // Small color dot before the text
}

const styles: Record<BadgeVariant, string> = {
    success:   "bg-[#e7f6ec] text-[#17753a] border-[#b9dfc5]",
    warning:   "bg-[#fdf6e3] text-[#8a5e00] border-[#ecd9a8]",
    danger:    "bg-[#fdeeee] text-[#b51d27] border-[#f0c4c7]",
    info:      "bg-[#e8f1fb] text-[#155fb5] border-[#b9d3f0]",
    default:   "bg-[#eef3f8] text-[#516375] border-[#c3cfda]",
    secondary: "bg-[#eef3f8] text-[#516375] border-[#c3cfda]",
    error:     "bg-[#fdeeee] text-[#b51d27] border-[#f0c4c7]",
    primary:   "bg-[#e8f1fb] text-[#155fb5] border-[#b9d3f0]",
    dark:      "bg-[#e4e8ec] text-[#1f2d3d] border-[#c3cbd3]",
};

const dotColors: Record<BadgeVariant, string> = {
    success:   "bg-[#17753a]",
    warning:   "bg-[#8a5e00]",
    danger:    "bg-[#c5202b]",
    info:      "bg-[#155fb5]",
    default:   "bg-[#5c6f82]",
    secondary: "bg-[#5c6f82]",
    error:     "bg-[#c5202b]",
    primary:   "bg-[#155fb5]",
    dark:      "bg-[#1f2d3d]",
};

const badgeSizes = {
    sm: "px-1.5 text-[10px] leading-[15px]",
    md: "px-2 text-[11px] leading-[18px]",
    lg: "px-2.5 text-[13px] leading-[22px]",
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
            const estHeight = (resolvedOptions?.length || 4) * 36 + 10;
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
                    className={`fixed z-[9999] bg-white border border-[#c3cfda] rounded shadow-sm py-1 ${dropdownWidth} flex flex-col overflow-hidden divide-y divide-[#d8e1e9] normal-case transition-all duration-150 ease-out transform ${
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
                                className={`w-full text-left p-2.5 text-[13px] flex items-center justify-between gap-3 font-medium whitespace-nowrap transition-colors hover:bg-[#f6f9fb] disabled:opacity-40 disabled:hover:bg-transparent ${
                                    isSelected ? "text-[#155fb5] bg-[#e8f1fb]" : "text-[#1f2d3d]"
                                }`}
                            >
                                <span className="flex items-center gap-2 whitespace-nowrap">
                                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${dotColors[optVariant] || "bg-[#5c6f82]"}`} />
                                    <span>{optLabel}</span>
                                </span>
                                {isSelected && <Check size={13} className="text-[#155fb5] shrink-0 ml-1" />}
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
