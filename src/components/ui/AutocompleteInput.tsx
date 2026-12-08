import React, { useState, useRef, useEffect } from "react";
import { useMountTransition } from "@/hooks/useMountTransition";
import { createPortal } from "react-dom";
import { Input } from "./Input";
import { type LucideIcon, Check, ChevronRight } from "lucide-react";

interface AutocompleteInputProps {
    label?: string;
    value: string;
    onChange: (val: string) => void;
    suggestions: string[];
    placeholder?: string;
    icon?: LucideIcon;
    className?: string;
    required?: boolean;
    error?: string;
    minLength?: number;
    multiline?: boolean;
    rows?: number;
}

const AutocompleteInput: React.FC<AutocompleteInputProps> = ({
    label,
    value,
    onChange,
    suggestions = [],
    placeholder,
    icon,
    className = "",
    required,
    error,
    minLength = 3,
    multiline = false,
    rows = 3
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const [dropdownPos, setDropdownPos] = useState<{ top: number; left: number; width: number; isUpwards?: boolean } | null>(null);
    
    const containerRef = useRef<HTMLDivElement>(null);
    const suggestionsRef = useRef<HTMLDivElement>(null);

    const { mounted, active } = useMountTransition(isOpen);

    const filteredSuggestions = (suggestions || []).filter(s => 
        !value || s.toLowerCase().includes(value.toLowerCase())
    );

    const updatePosition = () => {
        if (containerRef.current) {
            const rect = containerRef.current.querySelector('input, textarea')?.getBoundingClientRect() || containerRef.current.getBoundingClientRect();
            const spaceBelow = window.innerHeight - rect.bottom;
            const dropdownHeight = 240;
            const openUpwards = spaceBelow < dropdownHeight && rect.top > dropdownHeight;

            setDropdownPos({
                top: openUpwards ? rect.top : rect.bottom,
                left: rect.left,
                width: rect.width,
                isUpwards: openUpwards,
            });
        }
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                const portal = document.getElementById('autocomplete-portal');
                if (portal && !portal.contains(event.target as Node)) {
                    setIsOpen(false);
                }
            }
        };

        if (isOpen) {
            updatePosition();
            document.addEventListener("mousedown", handleClickOutside);
            window.addEventListener("scroll", updatePosition, true);
            window.addEventListener("resize", updatePosition);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            window.removeEventListener("scroll", updatePosition, true);
            window.removeEventListener("resize", updatePosition);
        };
    }, [isOpen]);

    useEffect(() => {
        setHighlightedIndex(-1);
        if (isOpen) updatePosition();
    }, [value, isOpen]);

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (!isOpen || filteredSuggestions.length === 0) return;

        switch (e.key) {
            case "ArrowDown":
                e.preventDefault();
                setHighlightedIndex(prev => 
                    prev < filteredSuggestions.length - 1 ? prev + 1 : prev
                );
                break;
            case "ArrowUp":
                e.preventDefault();
                setHighlightedIndex(prev => prev > 0 ? prev - 1 : prev);
                break;
            case "Enter":
                if (highlightedIndex >= 0 && highlightedIndex < filteredSuggestions.length) {
                    e.preventDefault();
                    onChange(filteredSuggestions[highlightedIndex]);
                    setIsOpen(false);
                }
                break;
            case "Escape":
                setIsOpen(false);
                break;
        }
    };

    useEffect(() => {
        if (highlightedIndex >= 0 && suggestionsRef.current) {
            const highlightedEl = suggestionsRef.current.children[highlightedIndex] as HTMLElement;
            if (highlightedEl) {
                highlightedEl.scrollIntoView({ block: "nearest" });
            }
        }
    }, [highlightedIndex]);

    const handleBlur = (e: React.FocusEvent) => {
        if (containerRef.current && !containerRef.current.contains(e.relatedTarget as Node)) {
            const portal = document.getElementById('autocomplete-portal');
            if (portal && !portal.contains(e.relatedTarget as Node)) {
                setIsOpen(false);
            } else if (!portal) {
                setIsOpen(false);
            }
        }
    };

    return (
        <div className={`relative ${className}`} ref={containerRef} onKeyDown={handleKeyDown} onBlur={handleBlur}>
            <Input 
                label={label}
                placeholder={placeholder}
                value={value}
                required={required}
                error={error}
                multiline={multiline}
                rows={rows}
                onChange={(e) => {
                    onChange(e.target.value);
                    setIsOpen(true);
                }}
                onFocus={() => {
                    updatePosition();
                    setIsOpen(true);
                }}
                onBlur={handleBlur}
                icon={icon}
                autoComplete="off"
            />
            
            {mounted && value.length >= minLength && filteredSuggestions.length > 0 && dropdownPos && createPortal(
                <div 
                    id="autocomplete-portal"
                    className={`fixed bg-white border border-line rounded-dropdown shadow-sm z-[99999] overflow-hidden flex flex-col transition-all duration-150 ease-out transform ${
                        dropdownPos.isUpwards ? "origin-bottom" : "origin-top"
                    } ${
                        active
                            ? "opacity-100 scale-100 translate-y-0"
                            : `opacity-0 scale-95 ${dropdownPos.isUpwards ? "translate-y-1" : "-translate-y-1"} pointer-events-none`
                    }`}
                    style={{
                        top: dropdownPos.isUpwards ? "auto" : `${dropdownPos.top}px`,
                        bottom: dropdownPos.isUpwards ? `${window.innerHeight - dropdownPos.top}px` : "auto",
                        left: `${dropdownPos.left}px`,
                        width: `${dropdownPos.width}px`
                    }}
                >
                    <div className="max-h-[240px] overflow-y-auto custom-scrollbar flex-1" ref={suggestionsRef}>
                        {filteredSuggestions.map((suggestion, idx) => {
                            const isSelected = value === suggestion;
                            const isHighlighted = idx === highlightedIndex;
                            return (
                                <button
                                    key={idx}
                                    type="button"
                                    tabIndex={-1}
                                    className={`w-full text-left p-2 text-[length:var(--font-size-base)] flex items-center justify-between gap-2 transition-colors border-b border-line/70 last:border-b-0
                                        ${isHighlighted ? "bg-dropdown-hover text-primary" : "text-ink hover:bg-surface-subtle"}
                                        ${isSelected ? "font-semibold text-primary bg-primary-soft" : ""}
                                    `}
                                    onMouseDown={(e) => {
                                        e.preventDefault();
                                        onChange(suggestion);
                                        setIsOpen(false);
                                    }}
                                    onMouseEnter={() => setHighlightedIndex(idx)}
                                >
                                    <div className="flex items-center gap-2 min-w-0">
                                        <ChevronRight size={14} className="text-ink-light shrink-0" />
                                        <span className="break-words leading-tight">{suggestion}</span>
                                    </div>
                                    {isSelected && <Check size={14} className="text-primary shrink-0" />}
                                </button>
                            );
                        })}
                    </div>
                </div>,
                document.body
            )}
        </div>
    );
};

export { AutocompleteInput };
