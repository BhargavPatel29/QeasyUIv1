import { Star } from "lucide-react";

interface StarRatingProps {
    value: number;
    onChange?: (val: number) => void;
    label?: string;
    required?: boolean;
    max?: number;
    size?: number;
    color?: "yellow" | "red" | "green" | "blue";
    showValue?: boolean;
}

export default function StarRating({
    value,
    onChange,
    label,
    required,
    max = 5,
    size = 22,
    color = "yellow",
    showValue = false,
}: StarRatingProps) {
    const colors = {
        yellow: "text-yellow-400 fill-yellow-400",
        red: "text-danger fill-danger",
        green: "text-success fill-success",
        blue: "text-primary fill-primary",
    };

    return (
        <div>
            {label && (
                <label className="block text-[length:var(--font-size-base)] font-semibold text-ink mb-1">
                    {label} {required && <span className="text-danger">*</span>}
                </label>
            )}
            <div className="flex items-center gap-1.5">
                {Array.from({ length: max }, (_, i) => i + 1).map(n => (
                    <button
                        key={n}
                        type="button"
                        onClick={() => onChange?.(n)}
                        disabled={!onChange}
                        className={onChange ? "focus:outline-none" : "cursor-default focus:outline-none"}
                    >
                        <Star
                            size={size}
                            className={n <= value
                                ? colors[color]
                                : onChange
                                    ? "text-line hover:text-yellow-300"
                                    : "text-line"}
                        />
                    </button>
                ))}
                {showValue && <span className="text-[length:var(--font-size-base)] font-semibold text-ink">{value} / {max}</span>}
            </div>
        </div>
    );
}
