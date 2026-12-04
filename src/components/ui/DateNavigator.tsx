import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { isSameDay, formatDateToYYYYMMDD as toInputDateString } from "@/utils/dateUtils";

export interface DateNavigatorProps {
    value: Date;
    onChange: (date: Date) => void;
    mode?: "date" | "month";
    minDate?: Date;
    maxDate?: Date;
    className?: string;
    appearance?: "line" | "boxed" | "soft";
}

const formatDateLabel = (d: Date): string => {
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);

    const dateStr = d.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });

    const dayName = d.toLocaleDateString("en-IN", { weekday: "short" });

    if (isSameDay(d, today)) {
        return `Today, ${dateStr}`;
    } else if (isSameDay(d, yesterday)) {
        return `Yesterday, ${dateStr}`;
    } else if (isSameDay(d, tomorrow)) {
        return `Tomorrow, ${dateStr}`;
    }

    return `${dayName}, ${dateStr}`;
};

const formatMonthLabel = (d: Date): string => {
    return d.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
    });
};

const toMonthInputString = (d: Date): string => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    return `${y}-${m}`;
};

const normalizeDate = (d: Date, mode: "date" | "month") => {
    if (mode === "month") {
        return new Date(d.getFullYear(), d.getMonth(), 1);
    }
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
};

export const DateNavigator: React.FC<DateNavigatorProps> = ({
    value,
    onChange,
    mode = "date",
    minDate,
    maxDate,
    className = "",
    appearance = "line",
}) => {
    const inputRef = useRef<HTMLInputElement>(null);

    const normVal = normalizeDate(value, mode);
    const normMin = minDate ? normalizeDate(minDate, mode) : null;
    const normMax = maxDate ? normalizeDate(maxDate, mode) : null;

    const isPrevDisabled = normMin ? normVal.getTime() <= normMin.getTime() : false;
    const isNextDisabled = normMax ? normVal.getTime() >= normMax.getTime() : false;

    const handlePrev = () => {
        if (isPrevDisabled) return;
        if (mode === "month") {
            const prev = new Date(value.getFullYear(), value.getMonth() - 1, 1);
            if (normMin && normalizeDate(prev, "month").getTime() < normMin.getTime()) return;
            onChange(prev);
        } else {
            const prev = new Date(value);
            prev.setDate(prev.getDate() - 1);
            if (normMin && normalizeDate(prev, "date").getTime() < normMin.getTime()) return;
            onChange(prev);
        }
    };

    const handleNext = () => {
        if (isNextDisabled) return;
        if (mode === "month") {
            const next = new Date(value.getFullYear(), value.getMonth() + 1, 1);
            if (normMax && normalizeDate(next, "month").getTime() > normMax.getTime()) return;
            onChange(next);
        } else {
            const next = new Date(value);
            next.setDate(next.getDate() + 1);
            if (normMax && normalizeDate(next, "date").getTime() > normMax.getTime()) return;
            onChange(next);
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.value) return;
        if (mode === "month") {
            const [y, m] = e.target.value.split("-").map(Number);
            if (y && m) {
                let targetDate = new Date(y, m - 1, 1);
                const normTarget = normalizeDate(targetDate, "month");
                if (normMin && normTarget.getTime() < normMin.getTime()) {
                    targetDate = normMin;
                } else if (normMax && normTarget.getTime() > normMax.getTime()) {
                    targetDate = normMax;
                }
                onChange(targetDate);
            }
        } else {
            const [y, m, d] = e.target.value.split("-").map(Number);
            if (y && m && d) {
                let targetDate = new Date(y, m - 1, d);
                const normTarget = normalizeDate(targetDate, "date");
                if (normMin && normTarget.getTime() < normMin.getTime()) {
                    targetDate = normMin;
                } else if (normMax && normTarget.getTime() > normMax.getTime()) {
                    targetDate = normMax;
                }
                onChange(targetDate);
            }
        }
    };

    const appearances = {
        line: "bg-white border-b border-line",
        boxed: "bg-white border border-line-input rounded",
        soft: "bg-surface-muted rounded",
    };

    return (
        <div className={`flex items-center justify-between h-[30px] px-0.5 ${appearances[appearance]} select-none ${className}`}>
            <button
                type="button"
                onClick={handlePrev}
                disabled={isPrevDisabled}
                className="p-0.5 rounded text-ink-secondary hover:text-ink hover:bg-surface-subtle active:bg-surface-active transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:text-ink-light"
                title={mode === "month" ? "Previous Month" : "Previous Day"}
            >
                <ChevronLeft size={18} />
            </button>

            <div className="relative flex items-center justify-center gap-1.5 px-3 py-0.5 rounded hover:bg-surface-subtle active:bg-surface-active cursor-pointer text-[length:var(--font-size-base)] font-semibold text-ink transition-colors">
                <span>{mode === "month" ? formatMonthLabel(value) : formatDateLabel(value)}</span>
                {mode === "month" ? (
                    <input
                        ref={inputRef}
                        type="month"
                        value={toMonthInputString(value)}
                        min={minDate ? toMonthInputString(minDate) : undefined}
                        max={maxDate ? toMonthInputString(maxDate) : undefined}
                        onChange={handleInputChange}
                        className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    />
                ) : (
                    <input
                        ref={inputRef}
                        type="date"
                        value={toInputDateString(value)}
                        min={minDate ? toInputDateString(minDate) : undefined}
                        max={maxDate ? toInputDateString(maxDate) : undefined}
                        onChange={handleInputChange}
                        className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    />
                )}
            </div>

            <button
                type="button"
                onClick={handleNext}
                disabled={isNextDisabled}
                className="p-0.5 rounded text-ink-secondary hover:text-ink hover:bg-surface-subtle active:bg-surface-active transition-colors disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:text-ink-light"
                title={mode === "month" ? "Next Month" : "Next Day"}
            >
                <ChevronRight size={18} />
            </button>
        </div>
    );
};

export default DateNavigator;
