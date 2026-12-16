import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "../../utils/cn";
import type { DetailAppearance, DetailItem } from "../../pages/DetailModal";

// Box with a title and label / value lines (the info section of DetailModal).
// Sizes and colors come from the --detail-section-* variables in index.css.
export interface InfoSectionProps {
    title?: string;
    icon?: LucideIcon;
    items: DetailItem[];
    columns?: 1 | 2;
    appearance?: DetailAppearance;
    className?: string;
}

const showValue = (value: ReactNode) => (value === null || value === undefined || value === "" ? "-" : value);

// Title strip of a section; DetailModal also uses it for its list and text sections
export function InfoSectionHeader({ title, icon: Icon, plain = false }: { title: string; icon?: LucideIcon; plain?: boolean }) {
    return (
        <h3
            className={cn(
                "detail-section-header flex items-center gap-2 font-semibold",
                plain ? "border-b border-line px-0" : "border-b border-line"
            )}
        >
            {Icon && <Icon size={15} className="shrink-0 text-ink-muted" />}
            {title}
        </h3>
    );
}

// Label / value lines, without the box and title
export function InfoSectionItems({
    items,
    columns = 1,
    appearance = "bordered",
}: {
    items: DetailItem[];
    columns?: 1 | 2;
    appearance?: DetailAppearance;
}) {
    const twoColumns = columns === 2;

    if (appearance === "stacked") {
        return (
            <dl className={cn("grid gap-x-4 gap-y-3 p-3", twoColumns && "sm:grid-cols-2")}>
                {items.map(({ label, value, fullWidth }) => (
                    <div key={label} className={cn("flex min-w-0 flex-col gap-0.5", fullWidth && "sm:col-span-2")}>
                        <dt className="text-[length:var(--font-size-xs)] font-semibold tracking-wide text-ink-muted uppercase">{label}</dt>
                        <dd className="break-words text-ink">{showValue(value)}</dd>
                    </div>
                ))}
            </dl>
        );
    }

    return (
        // -mb-px hides the line under the last row inside the section border
        <dl className={cn("-mb-px grid", twoColumns && "sm:grid-cols-2")}>
            {items.map(({ label, value, fullWidth }) => (
                <div
                    key={label}
                    className={cn(
                        "detail-section-row flex min-w-0",
                        appearance !== "plain" && "border-b",
                        appearance === "striped" && "even:bg-surface-subtle",
                        twoColumns && !fullWidth && "sm:odd:border-r",
                        fullWidth && "sm:col-span-2"
                    )}
                >
                    <dt
                        className={cn(
                            "detail-section-label shrink-0 font-medium",
                            appearance === "bordered" && "detail-section-label-bg border-r"
                        )}
                    >
                        {label}
                    </dt>
                    <dd className="detail-section-value min-w-0 flex-1 break-words">{showValue(value)}</dd>
                </div>
            ))}
        </dl>
    );
}

// The whole info section: box + title + lines
export function InfoSection({ title, icon, items, columns, appearance = "bordered", className }: InfoSectionProps) {
    const isPlain = appearance === "plain";

    return (
        <section className={cn("overflow-hidden", !isPlain && "detail-section-box shadow-xs", className)}>
            {title && <InfoSectionHeader title={title} icon={icon} plain={isPlain} />}
            <InfoSectionItems items={items} columns={columns} appearance={appearance} />
        </section>
    );
}

export default InfoSection;
