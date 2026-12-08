import React, { useState, useRef, useEffect } from "react";
import { useMountTransition } from "@/hooks/useMountTransition";
import { Filter, ChevronDown } from "lucide-react";
import Button from "./Button";

interface FilterMenuProps {
    children: React.ReactNode;
    activeCount?: number;
    align?: "left" | "right";
    label?: string;
    variant?: "primary" | "secondary";
}

const FilterMenu: React.FC<FilterMenuProps> = ({ children, activeCount = 0, align, label = "Filters", variant = "secondary" }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [dynamicAlign, setDynamicAlign] = useState<"left" | "right">("right");
    const menuRef = useRef<HTMLDivElement>(null);

    const { mounted, active } = useMountTransition(isOpen);

    useEffect(() => {
        if (!isOpen) return;

        const calculateAlignment = () => {
            if (menuRef.current) {
                const rect = menuRef.current.getBoundingClientRect();
                const spaceOnLeft = rect.right;
                const spaceOnRight = window.innerWidth - rect.left;

                if (spaceOnLeft < 288 && spaceOnRight > spaceOnLeft) {
                    setDynamicAlign("left");
                } else {
                    setDynamicAlign("right");
                }
            }
        };

        calculateAlignment();
        window.addEventListener("resize", calculateAlignment);

        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Node;
            const portal = document.getElementById("autocomplete-portal");
            if (portal && portal.contains(target)) {
                return;
            }
            if (menuRef.current && !menuRef.current.contains(target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            window.removeEventListener("resize", calculateAlignment);
        };
    }, [isOpen]);

    const effectiveAlign = align || dynamicAlign;

    return (
        <div className="relative inline-block text-left" ref={menuRef}>
            <Button
                variant={variant}
                icon={Filter}
                onClick={() => setIsOpen(!isOpen)}
                className="px-2 gap-2"
            >
                <span className="hidden sm:inline">{label}</span>
                {activeCount > 0 && (
                    <span className="px-1.5 py-0.5 text-[length:var(--font-size-xs)] bg-primary text-white rounded min-w-[20px] text-center font-bold">
                        {activeCount}
                    </span>
                )}
                <ChevronDown size={14} className={`hidden sm:block transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`} />
            </Button>

            {mounted && (
                <>
                    <div
                        className={`fixed inset-0 z-[99] transition-opacity duration-150 ease-out ${
                            active ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                        }`}
                        onClick={() => setIsOpen(false)}
                    />
                    <div
                        className={`absolute ${effectiveAlign === "right" ? "right-0 origin-top-right" : "left-0 origin-top-left"} mt-1 w-72 max-w-[calc(100vw-1.5rem)] bg-white border border-line rounded-dropdown shadow-sm z-[100] p-3 flex flex-col gap-4 transition-all duration-150 ease-out transform select-none ${
                            active
                                ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                                : "opacity-0 scale-95 -translate-y-1 pointer-events-none"
                        }`}
                    >
                        <div className="flex flex-col gap-3 max-h-[400px] overflow-y-auto px-0.5">
                            {children}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default FilterMenu;
