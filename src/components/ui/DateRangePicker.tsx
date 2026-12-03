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
}

type Preset = "Today" | "Yesterday" | "Last 7 Days" | "Last 30 Days" | "This Month" | "Last Month" | "Custom";

const DateRangePicker: React.FC<DateRangePickerProps> = ({ value, onChange, className = "", label, placeholder = "Select Date Range", disabled = false }) => {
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

        const portalTarget =
            (typeof document !== "undefined" && document.getElementById("app-portal-container")) ||
            (typeof document !== "undefined" && document.body) ||
            null;

        let portalLeft = 0;
        let portalTop = 0;
        let viewportWidth = window.innerWidth;
        let viewportHeight = window.innerHeight;

        if (portalTarget && portalTarget.id === "app-portal-container") {
            const pRect = portalTarget.getBoundingClientRect();
            portalLeft = pRect.left;
            portalTop = pRect.top;
            viewportWidth = pRect.width;
            viewportHeight = pRect.height;
        }

        const triggerLeft = rect.left - portalLeft;
        const triggerRight = rect.right - portalLeft;
        const triggerTop = rect.top - portalTop;
        const triggerBottom = rect.bottom - portalTop;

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

    const handlePresetClick = (preset: Preset) => {
        setActivePreset(preset);
        if (preset === "Custom") {
            return;
        }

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

        const newRange = { from: formatDateToYYYYMMDD(from), to: formatDateToYYYYMMDD(to) };
        setTempRange(newRange);
        onChange(newRange);
        setIsOpen(false);
    };

    const portalTarget =
        (typeof document !== "undefined" && document.getElementById("app-portal-container")) ||
        (typeof document !== "undefined" && document.body) ||
        null;

    const isAppPortal = portalTarget?.id === "app-portal-container";

    return (
        <div className={cn("relative", className)} ref={dropdownRef}>
            {label && <span className="block text-[13px] font-semibold text-[#1f2d3d] mb-1">{label}</span>}
            <button
                type="button"
                disabled={disabled}
                onClick={() => setIsOpen(!isOpen)}
                className={`flex items-center gap-2 pl-[6px] pr-[7px] h-[30px] border border-[#adbdcc] rounded text-[13px] transition-all focus:outline-none focus:ring-2 focus:ring-[#155fb5]/20 w-full ${
                    disabled ? "bg-[#eef3f8] text-[#8795a3] cursor-not-allowed" : "bg-white text-[#1f2d3d] hover:border-[#8fa5ba] cursor-pointer"
                }`}
            >
                <Calendar size={16} className="text-[#5c6f82]" />
                <span className="flex-1 text-left truncate tabular-nums text-[13px]">
                    {value.from && value.to ? `${formatDateLabel(value.from)} - ${formatDateLabel(value.to)}` : placeholder}
                </span>
                <ChevronDown size={14} className={cn("text-[#5c6f82] transition-transform duration-150", isOpen && "rotate-180")} />
            </button>

            {mounted && dropdownPos && portalTarget && createPortal(
                <>
                    <div
                        className={cn(
                            isAppPortal ? "absolute inset-0" : "fixed inset-0",
                            "z-[2999] transition-opacity duration-150 ease-out pointer-events-auto",
                            active ? "opacity-100" : "opacity-0 pointer-events-none"
                        )}
                        onClick={() => setIsOpen(false)}
                    />
                    <div
                        ref={popupRef}
                        style={{
                            position: isAppPortal ? "absolute" : "fixed",
                            top: dropdownPos.isUpwards ? "auto" : `${dropdownPos.top}px`,
                            bottom: dropdownPos.isUpwards ? `${dropdownPos.bottom}px` : "auto",
                            left: `${dropdownPos.left}px`,
                            width: `${dropdownPos.width}px`,
                            zIndex: 3000,
                        }}
                        className={cn(
                            "bg-white border border-[#c3cfda] rounded shadow-sm overflow-hidden flex flex-col md:flex-row transition-all duration-150 ease-out transform select-none pointer-events-auto",
                            dropdownPos.isUpwards ? "origin-bottom" : "origin-top",
                            active
                                ? "opacity-100 scale-100 translate-y-0"
                                : `opacity-0 scale-95 ${dropdownPos.isUpwards ? "-translate-y-1" : "translate-y-1"} pointer-events-none`
                        )}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="w-full md:w-[155px] border-b md:border-b-0 md:border-r border-[#c3cfda] bg-[#f6f9fb] p-2 flex flex-col gap-1 shrink-0">
                            {presets.map((preset) => (
                                <button
                                    key={preset}
                                    type="button"
                                    onClick={() => handlePresetClick(preset)}
                                    className={cn(
                                        "flex items-center justify-between px-3 py-1.5 text-[12px] font-semibold rounded transition-all cursor-pointer",
                                        activePreset === preset
                                            ? "bg-[#e8f1fb] text-[#155fb5] border border-[#155fb5]/20 shadow-sm"
                                            : "text-[#5c6f82] hover:bg-[#e1e9f1] border border-transparent"
                                    )}
                                >
                                    {preset}
                                    {activePreset === preset && <Check size={12} className="text-[#155fb5]" />}
                                </button>
                            ))}
                        </div>

                        <div className="flex-1 p-4 space-y-4 bg-white">
                            <div className="space-y-3">
                                <Input
                                    label="From Date"
                                    type="date"
                                    icon={Calendar}
                                    value={tempRange.from}
                                    onChange={(e) => {
                                        setTempRange({ ...tempRange, from: e.target.value });
                                        setActivePreset("Custom");
                                    }}
                                />
                                <Input
                                    label="To Date"
                                    type="date"
                                    icon={Calendar}
                                    value={tempRange.to}
                                    onChange={(e) => {
                                        setTempRange({ ...tempRange, to: e.target.value });
                                        setActivePreset("Custom");
                                    }}
                                />
                            </div>
                            <div className="pt-2">
                                <Button
                                    onClick={() => {
                                        onChange(tempRange);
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

