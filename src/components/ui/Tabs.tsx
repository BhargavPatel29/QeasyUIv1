import React from "react";
import { type LucideIcon } from "lucide-react";
import { cn } from "@/utils/cn";

export interface Tab {
    id: string;
    label: React.ReactNode;
    icon?: LucideIcon;
    className?: string;
    disabled?: boolean;
}

interface TabsProps {
    tabs: Tab[];
    activeTab: string;
    onChange: (id: string) => void;
    className?: string;
    fullWidth?: boolean;
    appearance?: "underline" | "pills" | "boxed";
}

export const Tabs: React.FC<TabsProps> = ({ tabs, activeTab, onChange, className, fullWidth = false, appearance = "underline" }) => {
    return (
        <div className={cn(
            "flex shrink-0 bg-white select-none",
            appearance !== "pills" && "border-b border-line",
            fullWidth ? "" : "gap-2 overflow-x-auto overflow-y-hidden custom-scrollbar-hide",
            className,
        )}>
            {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                const Icon = tab.icon;

                return (
                    <button
                        key={tab.id}
                        type="button"
                        disabled={tab.disabled}
                        onClick={() => onChange(tab.id)}
                        className={cn(
                            "h-[30px] px-2.5 text-[length:var(--font-size-base)] font-medium transition-colors relative outline-none hover:bg-surface-page/40 cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed",
                            appearance === "pills" && "rounded",
                            appearance === "pills" && isActive && "bg-primary-soft",
                            appearance === "boxed" && "rounded-t border border-b-0 border-transparent",
                            appearance === "boxed" && isActive && "border-line bg-surface-subtle",
                            fullWidth ? "flex-1" : "flex-shrink-0",
                            isActive ? "text-ink" : "text-ink-muted hover:text-ink",
                            tab.className
                        )}
                    >
                        <div className={cn("flex items-center gap-2", fullWidth && "justify-center")}>
                            {Icon && <Icon size={16} className={cn(isActive ? "text-primary" : "text-ink-light")} />}
                            <span className={cn(isActive ? "text-primary" : "text-ink-light")}>{tab.label}</span>
                        </div>
                        {isActive && appearance === "underline" && <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-primary rounded-t animate-in slide-in-from-bottom-1 duration-150 ease-out" />}
                    </button>
                );
            })}
        </div>
    );
};

export default Tabs;
