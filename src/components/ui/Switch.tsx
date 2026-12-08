import React from "react";
import { type ColorName, fillColors } from "@/utils/colors";

interface SwitchProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label?: string;
    disabled?: boolean;
    description?: string;
    color?: ColorName;
    size?: "sm" | "md" | "lg";
    labelPosition?: "left" | "right";
}

const Switch: React.FC<SwitchProps> = ({ checked, onChange, label, disabled, description, color = "primary", size = "md", labelPosition = "right" }) => {
    const sizes = {
        sm: { track: "w-5 h-3", knob: "w-2 h-2", on: "translate-x-2", label: "text-[length:var(--font-size-sm)]", description: "text-[length:var(--font-size-2xs)]" },
        md: { track: "w-7 h-4", knob: "w-3 h-3", on: "translate-x-3", label: "text-[length:var(--font-size-base)]", description: "text-[length:var(--font-size-xs)]" },
        lg: { track: "w-9 h-5", knob: "w-4 h-4", on: "translate-x-4", label: "text-[length:var(--font-size-base)]", description: "text-[length:var(--font-size-xs)]" },
    }[size];

    return (
        <label className={`flex items-center gap-2 select-none ${labelPosition === "left" ? "flex-row-reverse justify-end" : ""} ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}>
            <div className="relative">
                <input type="checkbox" className="sr-only" checked={checked} onChange={(e) => !disabled && onChange(e.target.checked)} />
                <div className={`${sizes.track} rounded-full transition-colors duration-150 ${checked ? fillColors[color] : "bg-switch-off"}`}></div>
                <div className={`absolute left-0.5 top-0.5 bg-white ${sizes.knob} rounded-full shadow-sm transition-transform duration-150 transform ${checked ? sizes.on : "translate-x-0"}`}></div>
            </div>
            {label && (
                <span className="flex flex-col">
                    <span className={`${sizes.label} font-medium text-ink`}>{label}</span>
                    {description && <span className={`${sizes.description} text-ink-muted`}>{description}</span>}
                </span>
            )}
        </label>
    );
};

export { Switch };

