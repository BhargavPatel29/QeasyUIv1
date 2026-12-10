import React from "react";
import { type LucideIcon } from "lucide-react";
import { type ColorName } from "../../utils/colors";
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
export declare function SegmentedControl<T extends string | number>({ options, value, onChange, label, required, className, color, appearance, size, pill, disabled, }: SegmentedControlProps<T>): React.JSX.Element;
export {};
