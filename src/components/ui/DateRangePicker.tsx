import React, { useState, useRef, useEffect, useLayoutEffect } from "react";
import { useMountTransition } from "@/hooks/useMountTransition";
import { createPortal } from "react-dom";
import { Calendar, ChevronDown, Check } from "lucide-react";
import Button from "./Button";
import { Input } from "./Input";
import { formatDateDisplay, formatDateToYYYYMMDD } from "@/utils/dateUtils";
import { cn } from "@/utils/cn";

export type DateRange = {
    from: string;
    to: string;
};

interface DateRangePickerProps {
    value: DateRange;
    onChange: (range: DateRange) => void;
    className?: string;
    label?: string;
    placeholder?: string;
    disabled?: boolean;
    minDate?: Date; // Earliest date that can be picked
    maxDate?: Date; // Latest date that can be picked
}

type Preset = "Today" | "Yesterday" | "Last 7 Days" | "Last 30 Days" | "This Month" | "Last Month" | "Custom";

const DateRangePicker: React.FC<DateRangePickerProps> = ({ value, onChange, className = "", label, placeholder = "Select Date Range", disabled = false, minDate, maxDate }) => {
    // Limits as "YYYY-MM-DD", the same format as the input values, so they compare as strings
    const minStr = minDate ? formatDateToYYYYMMDD(minDate) : "";
    const maxStr = maxDate ? formatDateToYYYYMMDD(maxDate) : "";
    const clampDate = (dateStr: string) => {
        if (!dateStr) return dateStr;
        if (minStr && dateStr < minStr) return minStr;
        if (maxStr && dateStr > maxStr) return maxStr;
        return dateStr;
    };
    const isRangeAllowed = (range: DateRange) =>
        (!minStr || range.from >= minStr) && (!maxStr || range.to <= maxStr);

    const [isOpen, setIsOpen] = useState(false);
    const [activePreset, setActivePreset] = useState<Preset>("Custom");
    const [tempRange, setTempRange] = useState<DateRange>(value);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const popupRef = useRef<HTMLDivElement>(null);

    const [dropdownPos, setDropdownPos] = useState<{
        top?: number;
        bottom?: number;
        left: number;
        width: number;
        isUpwards: boolean;
    } | null>(null);

    const presets: Preset[] = ["Today", "Yesterday", "Last 7 Days", "Last 30 Days", "This Month", "Last Month", "Custom"];

    const detectActivePreset = (range: DateRange): Preset => {
        if (!range || !range.from || !range.to) return "Custom";
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

        const parseDate = (str: string) => {
            const [y, m, d] = str.split("-").map(Number);
            return new Date(y, m - 1, d);
        };

        const from = parseDate(range.from);
        const to = parseDate(range.to);

        if (from.getTime() === today.getTime() && to.getTime() === today.getTime()) return "Today";

        const yesterday = new Date(today);
        yesterday.setDate(today.getDate() - 1);
        if (from.getTime() === yesterday.getTime() && to.getTime() === yesterday.getTime()) return "Yesterday";

        const sevenDaysAgo = new Date(today);
        sevenDaysAgo.setDate(today.getDate() - 6);
        if (from.getTime() === sevenDaysAgo.getTime() && to.getTime() === today.getTime()) return "Last 7 Days";

        const thirtyDaysAgo = new Date(today);
        thirtyDaysAgo.setDate(today.getDate() - 29);
        if (from.getTime() === thirtyDaysAgo.getTime() && to.getTime() === today.getTime()) return "Last 30 Days";

        const thisMonthStart = new Date(today.getFullYear(), today.getMonth(), 1);
        const thisMonthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0);
        if (from.getTime() === thisMonthStart.getTime() && to.getTime() === thisMonthEnd.getTime()) return "This Month";

        const lastMonthStart = new Date(today.getFullYear(), today.getMonth() - 1, 1);
        const lastMonthEnd = new Date(today.getFullYear(), today.getMonth(), 0);
        if (from.getTime() === lastMonthStart.getTime() && to.getTime() === lastMonthEnd.getTime()) return "Last Month";

        return "Custom";
    };

    useEffect(() => {
        setActivePreset(detectActivePreset(value));
        setTempRange(value);
    }, [value]);

    const updatePosition = () => {
        if (!dropdownRef.current) return;
        const rect = dropdownRef.current.getBoundingClientRect();
        const menuWidth = Math.min(360, window.innerWidth - 16);
        const menuHeight = 270;

        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;

        const triggerLeft = rect.left;
        const triggerRight = rect.right;
        const triggerTop = rect.top;
        const triggerBottom = rect.bottom;

        let left = triggerLeft;
        if (left + menuWidth > viewportWidth - 8) {
            left = triggerRight - menuWidth;
        }
        if (left + menuWidth > viewportWidth - 8) {
            left = viewportWidth - menuWidth - 8;
        }
        if (left < 8) {
            left = 8;
        }

        const spaceBelow = viewportHeight - triggerBottom;
        const openUpwards = spaceBelow < menuHeight + 10 && triggerTop > spaceBelow;

        if (openUpwards) {
            setDropdownPos({
                bottom: viewportHeight - triggerTop + 4,
                left,
                width: menuWidth,
                isUpwards: true,
            });
        } else {
            setDropdownPos({
                top: triggerBottom + 4,
                left,
                width: menuWidth,
                isUpwards: false,
            });
        }
    };

    // Declared before useMountTransition so the position is set before the popup mounts
    useLayoutEffect(() => {
        if (isOpen) updatePosition();
    }, [isOpen]);

    const { mounted, active } = useMountTransition(isOpen);

    useEffect(() => {
        if (!mounted) return;

        const handleReposition = () => {
            updatePosition();
        };

        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Node;
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(target) &&
                popupRef.current &&
                !popupRef.current.contains(target)
            ) {
                setIsOpen(false);
            }
        };

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setIsOpen(false);
            }
        };

        window.addEventListener("scroll", handleReposition, true);
        window.addEventListener("resize", handleReposition);
        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("scroll", handleReposition, true);
            window.removeEventListener("resize", handleReposition);
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [mounted]);

    const formatDateLabel = (dateStr: string) => formatDateDisplay(dateStr);

    const getPresetRange = (preset: Exclude<Preset, "Custom">): DateRange => {
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        let from = new Date(today);
        let to = new Date(today);

        switch (preset) {
            case "Yesterday":
                from.setDate(today.getDate() - 1);
                to.setDate(today.getDate() - 1);
                break;
            case "Last 7 Days":
                from.setDate(today.getDate() - 6);
                to.setDate(today.getDate());
                break;
            case "Last 30 Days":
                from.setDate(today.getDate() - 29);
                to.setDate(today.getDate());
                break;
            case "This Month":
                from = new Date(today.getFullYear(), today.getMonth(), 1);
                to = new Date(today.getFullYear(), today.getMonth() + 1, 0);
                break;
            case "Last Month":
                from = new Date(today.getFullYear(), today.getMonth() - 1, 1);
                to = new Date(today.getFullYear(), today.getMonth(), 0);
                break;
        }

        return { from: formatDateToYYYYMMDD(from), to: formatDateToYYYYMMDD(to) };
    };

    // A preset that goes outside minDate/maxDate can't be picked
    const isPresetDisabled = (preset: Preset) => preset !== "Custom" && !isRangeAllowed(getPresetRange(preset));

    const handlePresetClick = (preset: Preset) => {
        if (isPresetDisabled(preset)) return;
        setActivePreset(preset);
        if (preset === "Custom") {
            return;
        }

        const newRange = getPresetRange(preset);
        setTempRange(newRange);
        onChange(newRange);
        setIsOpen(false);
    };

    const portalTarget = typeof document !== "undefined" ? document.body : null;

    return (
        <div className={cn("relative", className)} ref={dropdownRef}>
            {label && <span className="block text-[length:var(--font-size-base)] font-semibold text-ink mb-1">{label}</span>}
            <button
                type="button"
                disabled={disabled}
                onClick={() => setIsOpen(!isOpen)}
                className={`flex items-center gap-2 pl-[6px] pr-[7px] h-[30px] border border-line-input rounded text-[length:var(--font-size-base)] transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-line-focus w-full ${
                    disabled ? "bg-surface-muted text-ink-light cursor-not-allowed" : "bg-white text-ink hover:border-line-input-hover cursor-pointer"
                }`}
            >
                <Calendar size={16} className="text-ink-muted" />
                <span className="flex-1 text-left truncate tabular-nums text-[length:var(--font-size-base)]">
                    {value.from && value.to ? `${formatDateLabel(value.from)} - ${formatDateLabel(value.to)}` : placeholder}
                </span>
                <ChevronDown size={14} className={cn("text-ink-muted transition-transform duration-150", isOpen && "rotate-180")} />
            </button>

            {mounted && dropdownPos && portalTarget && createPortal(
                <>
                    <div
                        className={cn(
                            "fixed inset-0",
                            "z-[2999] transition-opacity duration-150 ease-out pointer-events-auto",
                            active ? "opacity-100" : "opacity-0 pointer-events-none"
                        )}
                        onClick={() => setIsOpen(false)}
                    />
                    <div
                        ref={popupRef}
                        style={{
                            position: "fixed",
                            top: dropdownPos.isUpwards ? "auto" : `${dropdownPos.top}px`,
                            bottom: dropdownPos.isUpwards ? `${dropdownPos.bottom}px` : "auto",
                            left: `${dropdownPos.left}px`,
                            width: `${dropdownPos.width}px`,
                            zIndex: 3000,
                        }}
                        className={cn(
                            "bg-white border border-line rounded-dropdown shadow-sm overflow-hidden flex flex-col md:flex-row transition-all duration-150 ease-out transform select-none pointer-events-auto",
                            dropdownPos.isUpwards ? "origin-bottom" : "origin-top",
                            active
                                ? "opacity-100 scale-100 translate-y-0"
                                : `opacity-0 scale-95 ${dropdownPos.isUpwards ? "translate-y-1" : "-translate-y-1"} pointer-events-none`
                        )}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="w-full md:w-[155px] border-b md:border-b-0 md:border-r border-line bg-white flex flex-col shrink-0">
                            {presets.map((preset) => (
                                <button
                                    key={preset}
                                    type="button"
                                    disabled={isPresetDisabled(preset)}
                                    onClick={() => handlePresetClick(preset)}
                                    className={cn(
                                        "w-full flex items-center justify-between gap-2 p-2 text-left text-[length:var(--font-size-base)] font-medium transition-colors border-b border-line/70 last:border-b-0 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-ink",
                                        activePreset === preset
                                            ? "text-primary bg-primary-soft"
                                            : "text-ink hover:bg-dropdown-hover hover:text-primary"
                                    )}
                                >
                                    <span className="break-words leading-tight">{preset}</span>
                                    {activePreset === preset && <Check size={14} className="text-primary shrink-0" />}
                                </button>
                            ))}
                        </div>

                        <div className="flex-1 p-4 space-y-4 bg-white">
                            <div className="space-y-3">
                                <Input
                                    label="From Date"
                                    type="date"
                                    openPickerOnClick={false}
                                    showDateFormat
                                    min={minStr || undefined}
                                    max={maxStr || undefined}
                                    value={tempRange.from}
                                    onChange={(e) => {
                                        setTempRange({ ...tempRange, from: e.target.value });
                                        setActivePreset("Custom");
                                    }}
                                    onBlur={() => setTempRange((prev) => ({ ...prev, from: clampDate(prev.from) }))}
                                />
                                <Input
                                    label="To Date"
                                    type="date"
                                    openPickerOnClick={false}
                                    showDateFormat
                                    min={minStr || undefined}
                                    max={maxStr || undefined}
                                    value={tempRange.to}
                                    onChange={(e) => {
                                        setTempRange({ ...tempRange, to: e.target.value });
                                        setActivePreset("Custom");
                                    }}
                                    onBlur={() => setTempRange((prev) => ({ ...prev, to: clampDate(prev.to) }))}
                                />
                            </div>
                            <div className="pt-2">
                                <Button
                                    onClick={() => {
                                        onChange({ from: clampDate(tempRange.from), to: clampDate(tempRange.to) });
                                        setIsOpen(false);
                                    }}
                                    className="w-full"
                                    variant="primary"
                                >
                                    Apply Range
                                </Button>
                            </div>
                        </div>
                    </div>
                </>,
                portalTarget
            )}
        </div>
    );
};

export default DateRangePicker;

