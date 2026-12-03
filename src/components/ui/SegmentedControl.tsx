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
    const sizes = { sm: "h-7 text-[12px]", md: "h-[30px] text-[13px]", lg: "h-10 text-[14px]" };
    const selectedClass = appearance === "soft" ? softColors[color] : solidColors[color];

    return (
        <div className={`flex flex-col ${className}`}>
            {label && (
                <label className="block text-[13px] font-semibold text-[#1f2d3d] mb-1">
                    {label} {required && <span className="text-[#c5202b]">*</span>}
                </label>
            )}
            <div className={`flex ${pill ? "rounded-full" : "rounded"} border border-[#adbdcc] overflow-hidden bg-white ${sizes[size]} divide-x divide-[#c3cfda] ${disabled ? "opacity-50" : ""}`}>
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
                                    : "bg-white text-[#5c6f82] hover:text-[#1f2d3d] hover:bg-[#f6f9fb]"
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
