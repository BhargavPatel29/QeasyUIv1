import React from "react";
import { type ColorName } from "../../utils/colors";
interface ProgressProps {
    value?: number;
    max?: number;
    color?: ColorName;
    size?: "xs" | "sm" | "md" | "lg";
    label?: React.ReactNode;
    showValue?: "none" | "right" | "inside" | "above";
    striped?: boolean;
    animated?: boolean;
    indeterminate?: boolean;
    pill?: boolean;
    segments?: {
        value: number;
        color: ColorName;
        label?: string;
    }[];
    className?: string;
}
declare const Progress: React.FC<ProgressProps>;
interface CircleProgressProps {
    value?: number;
    max?: number;
    color?: ColorName;
    size?: number;
    thickness?: number;
    showValue?: boolean;
    label?: React.ReactNode;
    indeterminate?: boolean;
}
declare const CircleProgress: React.FC<CircleProgressProps>;
export { Progress, CircleProgress };
export default Progress;
