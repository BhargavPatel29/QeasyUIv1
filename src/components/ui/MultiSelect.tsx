import React, { useState, useRef, useEffect } from "react";
import { useMountTransition } from "@/hooks/useMountTransition";
import { ChevronDown, X, type LucideIcon, Plus } from "lucide-react";
import api from "@/service";

interface MultiSelectOption {
    id: number | string;
    label: string;
}

interface MultiSelectProps {
    options?: MultiSelectOption[];
    value: Array<number | string>;
    onChange: (selected: Array<number | string>, selectedOpts?: any[]) => void;
    label?: string;
    className?: string;
    placeholder?: string;
    icon?: LucideIcon;
    required?: boolean;
    disabled?: boolean;
    allowCustom?: boolean;
    limit?: number;
    asyncUrl?: string;
    valueKey?: string;
    labelKey?: string;
}

const MultiSelect: React.FC<MultiSelectProps> = ({ 
    options, value, onChange, label, className = "", placeholder = "Select items...", 
    icon: Icon, required, disabled = false, allowCustom = false, limit = 20,
    asyncUrl, valueKey, labelKey
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const { mounted, active } = useMountTransition(isOpen);

    const [asyncOptions, setAsyncOptions] = useState<any[]>([]);
    const [initialLoading, setInitialLoading] = useState(false);
    const [initialMultiLabels, setInitialMultiLabels] = useState<Record<string, string>>({});

    const getOptionValue = (option: any) => {
        if (option === null || option === undefined) return null;
        if (typeof option === "string" || typeof option === "number") return option;
        if (valueKey && option[valueKey] !== undefined) return option[valueKey];
        return option.value !== undefined ? option.value : (option.id !== undefined ? option.id : null);
    };

    const getOptionLabel = (option: any) => {
        if (option === null || option === undefined) return "";
        if (typeof option === "string" || typeof option === "number") return String(option);
        if (labelKey && option[labelKey] !== undefined) return String(option[labelKey]);
        
        const lbl = option.label !== undefined ? option.label :
                    (option.partyName !== undefined ? option.partyName :
                    (option.empName !== undefined ? option.empName :
                    (option.prdName !== undefined ? option.prdName :
                    (option.leadBusiness !== undefined ? option.leadBusiness :
                    (option.lmdBusiness !== undefined ? option.lmdBusiness :
                    (option.mName !== undefined ? option.mName :
                    option.label))))));
        return lbl ? String(lbl) : "";
    };

    const getOptionDescription = (option: any) => {
        if (option === null || option === undefined || typeof option === "string" || typeof option === "number") return undefined;
        if (option.description !== undefined) return option.description;
        if (option.partyCity !== undefined) return option.partyCity;
        if (option.callStatus !== undefined) return option.callStatus;
        if (option.prdDescription !== undefined) return option.prdDescription;
        if (option.lmdCity !== undefined) {
            return [option.lmdCity, option.lmdState].filter(Boolean).join(", ");
        }
        return undefined;
    };

    const fetchAsyncOptions = async (query: string) => {
        if (!asyncUrl) return;
        try {
            const res = await api.get(asyncUrl, {
                params: { search: query, limit }
            });
            setAsyncOptions(Array.isArray(res.data) ? res.data : []);
        } catch (err) {
            console.error("Failed to fetch async options", err);
        }
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        setHighlightedIndex(-1);
    }, [searchTerm, isOpen]);

    // Load options when opened or search term changes
    useEffect(() => {
        if (!isOpen || !asyncUrl) return;

        if (searchTerm === "") {
            fetchAsyncOptions("");
            return;
        }

        const handler = setTimeout(() => {
            fetchAsyncOptions(searchTerm);
        }, 300);

        return () => clearTimeout(handler);
    }, [isOpen, searchTerm, asyncUrl]);

    // Load initial multi select labels
    useEffect(() => {
        if (asyncUrl && Array.isArray(value) && value.length > 0) {
            const currentOpts = asyncOptions.length > 0 ? asyncOptions : (options || []);
            const missingValues = value.filter(val => {
                const opt = currentOpts.find(o => String(getOptionValue(o)) === String(val));
                return !opt && !initialMultiLabels[String(val)];
            });

            if (missingValues.length > 0) {
                setInitialLoading(true);
                api.get(asyncUrl, { params: { id: missingValues.join(',') } })
                    .then(res => {
                        const data = Array.isArray(res.data) ? res.data : [];
                        const newLabels = { ...initialMultiLabels };
                        data.forEach((item: any) => {
                            newLabels[String(getOptionValue(item))] = getOptionLabel(item);
                        });
                        setInitialMultiLabels(newLabels);
                    })
                    .catch(err => {
                        console.error("Failed to fetch initial multi labels", err);
                    })
                    .finally(() => {
                        setInitialLoading(false);
                    });
            }
        }
    }, [value, asyncUrl]);

    const activeOptions = asyncUrl ? asyncOptions : (options || []);

    const filteredOptions = asyncUrl
        ? activeOptions
        : activeOptions.filter((option) =>
            getOptionLabel(option).toLowerCase().includes(searchTerm.toLowerCase())
          );

    const visibleOptions = limit && !asyncUrl ? filteredOptions.slice(0, limit) : filteredOptions;
    
    const hasMoreOptions = asyncUrl
        ? filteredOptions.length >= (limit || 0)
        : filteredOptions.length > (limit || 0);

    const selectedOptions = value.map((val) => {
        const option = activeOptions.find((opt) => String(getOptionValue(opt)) === String(val));
        if (option) {
            return { id: val, label: getOptionLabel(option) };
        }
        return { id: val, label: initialMultiLabels[String(val)] || String(val) };
    });

    const toggleOption = (id: number | string) => {
        const strId = String(id);
        const exists = value.some(v => String(v) === strId);
        
        let nextValues: Array<number | string>;
        if (exists) {
            nextValues = value.filter((v) => String(v) !== strId);
        } else {
            nextValues = [...value, id];
        }
        
        const nextOpts = nextValues.map(val => {
            const opt = activeOptions.find(o => String(getOptionValue(o)) === String(val));
            return opt || { id: val, label: initialMultiLabels[String(val)] || String(val) };
        });

        onChange(nextValues, nextOpts);
        setSearchTerm("");
        setTimeout(() => inputRef.current?.focus(), 0);
    };

    const removeOption = (id: number | string) => {
        const strId = String(id);
        const nextValues = value.filter((v) => String(v) !== strId);
        const nextOpts = nextValues.map(val => {
            const opt = activeOptions.find(o => String(getOptionValue(o)) === String(val));
            return opt || { id: val, label: initialMultiLabels[String(val)] || String(val) };
        });
        onChange(nextValues, nextOpts);
        setTimeout(() => inputRef.current?.focus(), 0);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "ArrowDown") {
            e.preventDefault();
            if (!isOpen) setIsOpen(true);
            setHighlightedIndex((prev) => (prev < visibleOptions.length - 1 ? prev + 1 : prev));
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : prev));
        } else if (e.key === "Enter") {
            if (isOpen && highlightedIndex >= 0 && highlightedIndex < visibleOptions.length) {
                e.preventDefault();
                const opt = visibleOptions[highlightedIndex];
                toggleOption(getOptionValue(opt));
            } else {
                const term = searchTerm.trim().replace(/,$/, "");
                if (term) {
                    e.preventDefault();
                    const match = activeOptions.find((opt) => getOptionLabel(opt).toLowerCase() === term.toLowerCase());
                    if (match) {
                        const val = getOptionValue(match);
                        if (!value.includes(val)) {
                            toggleOption(val);
                        }
                        setSearchTerm("");
                    } else if (filteredOptions.length > 0) {
                        const firstOpt = filteredOptions[0];
                        const val = getOptionValue(firstOpt);
                        if (!value.includes(val)) {
                            toggleOption(val);
                        }
                        setSearchTerm("");
                    } else if (allowCustom) {
                        if (!value.includes(term)) {
                            onChange([...value, term]);
                        }
                        setSearchTerm("");
                    }
                    setTimeout(() => inputRef.current?.focus(), 0);
                }
            }
        } else if (e.key === "Escape") {
            setIsOpen(false);
        } else if (e.key === "Backspace" && !searchTerm && value.length > 0) {
            removeOption(value[value.length - 1]);
        }
    };

    const handleBlur = (e: React.FocusEvent) => {
        if (dropdownRef.current && !dropdownRef.current.contains(e.relatedTarget as Node)) {
            setIsOpen(false);
        }
    };

    return (
        <div className={`relative ${className} ${isOpen ? "z-[1000]" : "z-0"}`} ref={dropdownRef} onBlur={handleBlur}>
            {label && (
                <label className="block text-[length:var(--font-size-base)] font-semibold text-ink mb-1">
                    {label} {required && <span className="text-danger">*</span>}
                </label>
            )}

            <div
                className={`relative w-full min-h-[30px] border rounded transition-all focus-within:ring-2 focus-within:ring-primary/15 focus-within:border-primary ${
                    disabled ? "bg-surface-muted border-line-input cursor-not-allowed" : "bg-white border-line-input hover:border-line-input-hover"
                } ${Icon ? "pl-[31px]" : "pl-3"} pr-[6px] py-[3px] flex flex-wrap gap-1.5 items-center cursor-text`}
                onClick={() => inputRef.current?.focus()}
            >
                {Icon && (
                    <div className="absolute left-[6px] top-[6px] text-ink-light pointer-events-none flex items-center">
                        <Icon size={16} strokeWidth={2} />
                    </div>
                )}

                {selectedOptions.map((opt) => (
                    <span
                        key={opt.id}
                        className="inline-flex items-center gap-1 px-1.5 py-px bg-primary-soft text-primary rounded text-[length:var(--font-size-sm)] font-medium border border-primary/20 animate-in zoom-in-95 duration-150 ease-out"
                    >
                        {opt.label}
                        {!disabled && (
                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    removeOption(opt.id);
                                }}
                                className="ml-1 hover:bg-primary/20 rounded"
                            >
                                <X size={12} />
                            </button>
                        )}
                    </span>
                ))}

                <input
                    ref={inputRef}
                    type="text"
                    disabled={disabled}
                    className="flex-1 min-w-[60px] bg-transparent border-none text-[length:var(--font-size-base)] text-ink focus:outline-none p-0 h-5 placeholder:text-ink-light"
                    placeholder={value.length === 0 ? placeholder : ""}
                    value={searchTerm}
                    onChange={(e) => {
                        setSearchTerm(e.target.value);
                        setIsOpen(true);
                    }}
                    onFocus={() => setIsOpen(true)}
                    onKeyDown={handleKeyDown}
                />

                <ChevronDown
                    className={`ml-auto shrink-0 text-ink-muted transition-transform duration-150 cursor-pointer ${isOpen ? "rotate-180" : ""}`}
                    size={16}
                    onClick={(e) => {
                        e.stopPropagation();
                        setIsOpen(!isOpen);
                    }}
                />
            </div>

            {mounted && !disabled && (
                <div className={`absolute top-full left-0 mt-1 w-full bg-white border border-line rounded-dropdown shadow-sm z-[1001] overflow-hidden origin-top transition-all duration-150 ease-out transform ${
                    active
                        ? "opacity-100 scale-100 translate-y-0"
                        : "opacity-0 scale-95 -translate-y-1 pointer-events-none"
                }`}>
                    <div className="max-h-60 overflow-y-auto py-1">
                        {searchTerm.trim() && allowCustom && !activeOptions.some((opt) => getOptionLabel(opt).toLowerCase() === searchTerm.trim().toLowerCase()) && (
                            <button
                                type="button"
                                onClick={() => {
                                    const term = searchTerm.trim();
                                    if (!value.includes(term)) {
                                        onChange([...value, term]);
                                    }
                                    setSearchTerm("");
                                    setTimeout(() => inputRef.current?.focus(), 0);
                                }}
                                className="w-full flex items-center gap-2 p-2.5 text-[length:var(--font-size-base)] text-primary hover:bg-surface-subtle transition-colors text-left border-b border-line mb-1"
                            >
                                <Plus size={14} />
                                <span>
                                    Add custom: <span className="font-bold">"{searchTerm}"</span>
                                </span>
                            </button>
                        )}
                        {visibleOptions.length > 0 ? (
                            <>
                                {visibleOptions.map((option, index) => {
                                    const optVal = getOptionValue(option);
                                    const optLabel = getOptionLabel(option);
                                    const isSelected = value.some(v => String(v) === String(optVal));
                                    const isHighlighted = index === highlightedIndex;
                                    return (
                                        <button
                                            key={optVal}
                                            type="button"
                                            tabIndex={-1}
                                            onClick={() => toggleOption(optVal)}
                                            className={`w-full flex items-center gap-2 p-2.5 text-[length:var(--font-size-base)] text-left transition-colors border-b border-line/50 last:border-b-0 ${
                                                isSelected ? "bg-surface-subtle text-primary font-medium" : "text-ink"
                                            } ${isHighlighted ? "bg-surface-page" : isSelected ? "" : "hover:bg-surface-page"}`}
                                        >
                                            <div
                                                className={`w-4 h-4 border rounded flex items-center justify-center shrink-0 transition-all ${
                                                    isSelected ? "bg-primary border-primary" : "border-line bg-white"
                                                }`}
                                            >
                                                {isSelected && (
                                                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                                                        <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                )}
                                            </div>
                                            <div className="flex flex-col min-w-0">
                                                <span className="break-words leading-tight">{optLabel}</span>
                                                {getOptionDescription(option) && (
                                                    <span className="text-[length:var(--font-size-sm)] text-ink-muted font-normal truncate opacity-80 leading-tight mt-0.5">
                                                        {getOptionDescription(option)}
                                                    </span>
                                                )}
                                            </div>
                                        </button>
                                    );
                                })}
                                {hasMoreOptions && (
                                    <div className="px-3 py-1.5 text-center text-[length:var(--font-size-xs)] text-ink-muted bg-surface-subtle border-t border-line font-medium sticky bottom-0">
                                        Search for more options...
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="px-3 py-2 text-[length:var(--font-size-base)] text-ink-muted italic">No results found</div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export { MultiSelect };
