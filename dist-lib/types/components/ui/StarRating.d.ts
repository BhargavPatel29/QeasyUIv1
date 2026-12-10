interface StarRatingProps {
    value: number;
    onChange?: (val: number) => void;
    label?: string;
    required?: boolean;
    max?: number;
    size?: number;
    color?: "yellow" | "red" | "green" | "blue";
    showValue?: boolean;
    allowHalf?: boolean;
    showLabel?: boolean;
    labels?: string[];
    variant?: "star" | "smiley";
}
export default function StarRating({ value, onChange, label, required, max, size, color, showValue, allowHalf, showLabel, labels, variant, }: StarRatingProps): import("react").JSX.Element;
export {};
