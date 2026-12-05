import { useState } from "react";
import { Angry, Frown, Laugh, Meh, Smile, Star } from "lucide-react";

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

const defaultLabels = ["Poor", "Fair", "Good", "Very Good", "Excellent"];

const smileyFaces = [
    { Icon: Angry, activeClass: "text-danger bg-danger-soft border-danger-border", defaultLabel: "Poor" },
    { Icon: Frown, activeClass: "text-warning-text bg-warning-soft border-warning-soft-border", defaultLabel: "Fair" },
    { Icon: Meh, activeClass: "text-warning-hover bg-warning-soft border-warning-soft-border", defaultLabel: "Good" },
    { Icon: Smile, activeClass: "text-primary bg-primary-soft border-primary-border", defaultLabel: "Very Good" },
    { Icon: Laugh, activeClass: "text-success-text bg-success-soft border-success-border", defaultLabel: "Excellent" },
];

export default function StarRating({
    value,
    onChange,
    label,
    required,
    max = 5,
    size = 22,
    color = "yellow",
    showValue = false,
    allowHalf = false,
    showLabel = false,
    labels = defaultLabels,
    variant = "star",
}: StarRatingProps) {
    const [hoverValue, setHoverValue] = useState<number | null>(null);

    const colors = {
        yellow: "text-yellow-400 fill-yellow-400",
        red: "text-danger fill-danger",
        green: "text-success fill-success",
        blue: "text-primary fill-primary",
    };

    const isInteractive = Boolean(onChange);
    const displayValue = hoverValue ?? value;
    const effectiveMax = variant === "smiley" ? smileyFaces.length : max;

    const labelIndex =
        displayValue > 0 && labels.length > 0
            ? Math.min(labels.length - 1, Math.max(0, Math.ceil((displayValue / effectiveMax) * labels.length) - 1))
            : -1;
    const activeRatingLabel = labelIndex >= 0 ? labels[labelIndex] : "";

    return (
        <div>
            {label && (
                <label className="block text-[length:var(--font-size-base)] font-semibold text-ink mb-1">
                    {label} {required && <span className="text-danger">*</span>}
                </label>
            )}
            <div
                className="flex flex-wrap items-center gap-1.5"
                onMouseLeave={() => isInteractive && setHoverValue(null)}
            >
                {variant === "smiley" ? (
                    smileyFaces.map(({ Icon, activeClass, defaultLabel }, idx) => {
                        const n = idx + 1;
                        const isActive = Math.round(displayValue) === n;
                        return (
                            <button
                                key={n}
                                type="button"
                                onClick={() => onChange?.(n)}
                                onMouseEnter={() => isInteractive && setHoverValue(n)}
                                disabled={!isInteractive}
                                title={labels[idx] ?? defaultLabel}
                                className={`inline-flex items-center justify-center rounded-full border p-1 transition-all duration-150 focus:outline-none ${
                                    isActive
                                        ? `${activeClass} scale-110`
                                        : isInteractive
                                          ? "border-transparent text-ink-light hover:bg-surface-subtle hover:text-ink-muted cursor-pointer"
                                          : "border-transparent text-line cursor-default"
                                }`}
                            >
                                <Icon size={size} />
                            </button>
                        );
                    })
                ) : (
                    Array.from({ length: max }, (_, i) => i + 1).map((n) => {
                        const isFull = displayValue >= n;
                        const isHalf = !isFull && (allowHalf || value % 1 !== 0) && displayValue >= n - 0.5;
                        const starIcon = (
                            <span className="relative inline-flex shrink-0" style={{ width: size, height: size }}>
                                <Star size={size} className="text-line" />
                                {(isFull || isHalf) && (
                                    <span
                                        className="pointer-events-none absolute inset-y-0 left-0 overflow-hidden"
                                        style={{ width: isFull ? "100%" : "50%" }}
                                    >
                                        <Star size={size} className={colors[color]} />
                                    </span>
                                )}
                            </span>
                        );

                        if (allowHalf && isInteractive) {
                            return (
                                <div key={n} className="relative inline-flex" style={{ width: size, height: size }}>
                                    {starIcon}
                                    <button
                                        type="button"
                                        aria-label={`Rate ${n - 0.5} out of ${max}`}
                                        onMouseEnter={() => setHoverValue(n - 0.5)}
                                        onClick={() => onChange?.(n - 0.5)}
                                        className="absolute inset-y-0 left-0 w-1/2 cursor-pointer focus:outline-none"
                                    />
                                    <button
                                        type="button"
                                        aria-label={`Rate ${n} out of ${max}`}
                                        onMouseEnter={() => setHoverValue(n)}
                                        onClick={() => onChange?.(n)}
                                        className="absolute inset-y-0 right-0 w-1/2 cursor-pointer focus:outline-none"
                                    />
                                </div>
                            );
                        }

                        return (
                            <button
                                key={n}
                                type="button"
                                onClick={() => onChange?.(n)}
                                onMouseEnter={() => isInteractive && setHoverValue(n)}
                                disabled={!isInteractive}
                                className={`inline-flex transition-transform duration-150 focus:outline-none ${
                                    isInteractive ? "cursor-pointer hover:scale-105" : "cursor-default"
                                }`}
                            >
                                {starIcon}
                            </button>
                        );
                    })
                )}

                {showLabel && activeRatingLabel && (
                    <span className="ml-1 rounded border border-line bg-surface-muted px-2 py-0.5 text-[length:var(--font-size-xs)] font-semibold text-ink">
                        {activeRatingLabel}
                    </span>
                )}
                {showValue && (
                    <span className="ml-0.5 text-[length:var(--font-size-base)] font-semibold text-ink font-numeric">
                        {value} / {effectiveMax}
                    </span>
                )}
            </div>
        </div>
    );
}
