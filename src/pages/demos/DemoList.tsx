import type { ReactNode } from "react";

export interface DemoItem {
    title: string;
    content: ReactNode;
}

// Every variant with its small name above it
export function DemoList({ items }: { items: DemoItem[] }) {
    return (
        <div className="flex flex-col gap-4">
            {items.map(({ title, content }) => (
                <div key={title}>
                    <h3 className="mb-1.5 text-[length:var(--font-size-sm)] font-medium text-ink-muted">{title}</h3>
                    {content}
                </div>
            ))}
        </div>
    );
}
