import React from "react";
import { type LucideIcon } from "lucide-react";
import { type ColorName, softColors, solidColors } from "@/utils/colors";

interface SegmentedControlOption<T> {
    label: string;
    value: T;
    icon?: LucideIcon;
}

interface SegmentedControlProps<T> {
    options: SegmentedControlOption<T>[];
    value: T;
    onChange: (value: T) => void;
    label?: string;
    required?: boolean;
    className?: string;
    color?: ColorName;
    appearance?: "solid" | "soft";
    size?: "sm" | "md" | "lg";
    pill?: boolean;
    disabled?: boolean;
}

export function SegmentedControl<T extends string | number>({
    options,
    value,
    onChange,
    label,
    required,
    className = "",
    color = "primary",
    appearance = "solid",
    size = "md",
    pill = false,
    disabled = false,
}: SegmentedControlProps<T>) {
    const sizes = { sm: "h-7 text-[length:var(--font-size-sm)]", md: "h-[30px] text-[length:var(--font-size-base)]", lg: "h-10 text-[length:var(--font-size-md)]" };
    const selectedClass = appearance === "soft" ? softColors[color] : solidColors[color];

    return (
        <div className={`flex flex-col ${className}`}>
            {label && (
                <label className="block text-[length:var(--font-size-base)] font-semibold text-ink mb-1">
                    {label} {required && <span className="text-danger">*</span>}
                </label>
            )}
            <div className={`flex ${pill ? "rounded-full" : "rounded"} border border-line-input overflow-hidden bg-white ${sizes[size]} divide-x divide-line ${disabled ? "opacity-50" : ""}`}>
                {options.map((opt) => {
                    const Icon = opt.icon;
                    const isSelected = value === opt.value;
                    return (
                        <button
                            key={String(opt.value)}
                            type="button"
                            disabled={disabled}
                            onClick={() => onChange(opt.value)}
                            className={`flex-1 h-full px-2 font-medium flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:cursor-not-allowed select-none whitespace-nowrap ${
                                isSelected
                                    ? `${selectedClass} font-semibold`
                                    : "bg-white text-ink-muted hover:text-ink hover:bg-surface-subtle"
                            }`}
                        >
                            {Icon && <Icon size={14} />}
                            <span>{opt.label}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
