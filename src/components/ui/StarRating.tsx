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
        red: "text-[#c5202b] fill-[#c5202b]",
        green: "text-[#18803a] fill-[#18803a]",
        blue: "text-[#155fb5] fill-[#155fb5]",
    };

    return (
        <div>
            {label && (
                <label className="block text-[13px] font-semibold text-[#1f2d3d] mb-1">
                    {label} {required && <span className="text-[#c5202b]">*</span>}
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
                                    ? "text-[#c3cfda] hover:text-yellow-300"
                                    : "text-[#c3cfda]"}
                        />
                    </button>
                ))}
                {showValue && <span className="text-[13px] font-semibold text-[#1f2d3d]">{value} / {max}</span>}
            </div>
        </div>
    );
}
