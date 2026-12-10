import React, { useState, useRef, useEffect } from "react";
import { useMountTransition } from "@/hooks/useMountTransition";
import { createPortal } from "react-dom";
import { ChevronDown, Check, Search, ChevronRight, X, type LucideIcon } from "lucide-react";
import { api } from "@/utils/request";
import { fmtDate8 } from "@/utils/dateUtils";

interface SelectOption {
    label: string;
    value: any;
    icon?: LucideIcon;
    description?: string;
}

interface SelectProps {
    options?: (string | SelectOption)[];
    value: any;
    onChange: (val: any, opt?: any) => void;
    label?: string;
    className?: string;
    placeholder?: string;
    searchable?: boolean;
    isMulti?: boolean;
    multiLine?: boolean;
    icon?: LucideIcon;
    required?: boolean;
    disabled?: boolean;
    error?: string;
    showOptionIcon?: boolean;
    size?: "sm" | "md" | "lg";
    clearable?: boolean;
    minSearchLength?: number;
    searchAfterChars?: number; // Async: full list shows on open, API search starts only after this many characters
    loadMore?: boolean; // Async: shows only `limit` items, and "Search for more" text at the bottom when there are more
    limit?: number;
    asyncUrl?: string;
    valueKey?: string;
    labelKey?: string;
    descriptionKey?: string | ((opt: any) => string | undefined);
}

const Select = React.forwardRef<HTMLDivElement, SelectProps>(({
    options, value, onChange, label, className = "", placeholder,
    searchable = true, isMulti = false, multiLine = false, icon: Icon,
    required, disabled = false, error, showOptionIcon = true,
    size = "md", clearable = false, minSearchLength = 0, searchAfterChars = 0, loadMore = false, limit = 20,
    asyncUrl, valueKey, labelKey, descriptionKey
}, ref) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [highlightedIndex, setHighlightedIndex] = useState(-1);
    const [dropdownPos, setDropdownPos] = useState<{ top: number; left: number; width: number; isUpwards?: boolean } | null>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);
    const optionsListRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);

    const { mounted, active } = useMountTransition(isOpen);

    // Use internal ref combined with external ref
    React.useImperativeHandle(ref, () => ({
        focus: () => buttonRef.current?.focus(),
        // Also keep the div if anyone needs it, but most users want focus
        ...dropdownRef.current
    } as any));

    // Update position whenever dropdown opens
    const updatePosition = () => {
        if (dropdownRef.current) {
            const rect = dropdownRef.current.getBoundingClientRect();
            const spaceBelow = window.innerHeight - rect.bottom;
            const dropdownHeight = 310; // Approx max height (240px options + search + padding)

            const openUpwards = spaceBelow < dropdownHeight && rect.top > dropdownHeight;

            setDropdownPos({
                top: openUpwards ? rect.top + 23 : rect.bottom + 0,
                left: rect.left,
                width: rect.width,
                isUpwards: openUpwards
            });
        }
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                const optionsMenu = document.getElementById('select-dropdown-portal');
                if (optionsMenu && !optionsMenu.contains(event.target as Node)) {
                    setIsOpen(false);
                }
            }
        };

        if (isOpen) {
            updatePosition();
            window.addEventListener("scroll", updatePosition, true);
            window.addEventListener("resize", updatePosition);
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            window.removeEventListener("scroll", updatePosition, true);
            window.removeEventListener("resize", updatePosition);
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen]);

    useEffect(() => {
        if (isOpen) {
            setSearchTerm("");
            setHighlightedIndex(-1);
            if (searchable && searchInputRef.current) {
                searchInputRef.current.focus();
            }
        }
    }, [isOpen, searchable]);

    const getOptionValue = (option: any) => {
        if (option === null || option === undefined) return "";
        if (typeof option === "string" || typeof option === "number") return option;
        if (valueKey && option[valueKey] !== undefined) {
            return option[valueKey];
        }
        return option.value !== undefined ? option.value : (option.id !== undefined ? option.id : null);
    };

    const getOptionLabel = (option: any) => {
        if (option === null || option === undefined) return "";
        if (typeof option === "string" || typeof option === "number") return String(option);
        if (labelKey && option[labelKey] !== undefined) {
            return String(option[labelKey]);
        }

        const lbl = option.label !== undefined ? option.label :
            (option.partyName !== undefined ? option.partyName :
                (option.quotCd !== undefined ? (option.quotCustName ? `${option.quotCd} — ${option.quotCustName}` : option.quotCd) :
                    (option.ordCd !== undefined ? (option.ordCustName ? `${option.ordCd} — ${option.ordCustName}` : option.ordCd) :
                        (option.step1CustName !== undefined && option.step1CustName ? option.step1CustName :
                            (option.leadBusiness !== undefined ? option.leadBusiness :
                                (option.lmdBusiness !== undefined ? option.lmdBusiness :
                                    (option.empName !== undefined ? option.empName :
                                        (option.prdName !== undefined ? option.prdName :
                                            (option.mmName !== undefined ? option.mmName :
                                                (option.pmName !== undefined ? option.pmName :
                                                    (option.mName !== undefined ? option.mName :
                                                        option.label)))))))))));
        return lbl ? String(lbl) : "";
    };

    const getOptionDescription = (option: any) => {
        if (option === null || option === undefined || typeof option === "string" || typeof option === "number") return undefined;
        if (typeof descriptionKey === "function") return descriptionKey(option);
        if (typeof descriptionKey === "string" && option[descriptionKey] !== undefined) return option[descriptionKey];
        if (option.description !== undefined) return option.description;

        // 1. Existing Customer (partyCity, partyState)
        if (option.partyCity !== undefined || option.partyState !== undefined) {
            return [option.partyCity, option.partyState].filter(Boolean).join(", ");
        }

        // 2. Sales Call (step1CustCity / leadCity, leadState, callStatus)
        if (option.callStatus !== undefined || option.callLeadManagerId !== undefined || option.callType !== undefined) {
            const loc = [option.step1CustCity || option.leadCity, option.leadState].filter(Boolean).join(", ");
            if (loc && option.callStatus) {
                return `${loc} · ${option.callStatus}`;
            }
            return loc || option.callStatus || undefined;
        }

        // 3. Lead (lmdCity, lmdState)
        if (option.lmdCity !== undefined || option.lmdState !== undefined) {
            return [option.lmdCity, option.lmdState].filter(Boolean).join(", ");
        }

        // 4. Quotation (quotCustCity, quotCustState, quotDate, quotStatus)
        if (option.quotCd !== undefined) {
            const loc = [option.quotCustCity, option.quotCustState].filter(Boolean).join(", ");
            const parts = [
                loc,
                option.quotDate ? fmtDate8(option.quotDate) : undefined,
                option.quotStatus
            ].filter(Boolean);
            if (parts.length > 0) return parts.join(" · ");
            if (option.quotCustName) return option.quotCustName;
        }

        // 5. Sales Order
        if (option.ordCd !== undefined) {
            const loc = [option.ordCustCity, option.ordCustState].filter(Boolean).join(", ");
            const parts = [
                loc,
                option.ordDate ? fmtDate8(option.ordDate) : undefined,
                option.ordDispStatus
            ].filter(Boolean);
            if (parts.length > 0) return parts.join(" · ");
            if (option.ordCustName) return option.ordCustName;
        }

        if (option.prdDescription !== undefined) return option.prdDescription;
        return undefined;
    };

    const [asyncOptions, setAsyncOptions] = useState<(string | SelectOption)[]>([]);
    const [initialLoading, setInitialLoading] = useState(false);
    const [initialLabel, setInitialLabel] = useState<string>("");
    const [initialMultiLabels, setInitialMultiLabels] = useState<Record<string, string>>({});

    // loadMore: are there more results than `limit`
    const [hasNextPage, setHasNextPage] = useState(false);

    // loadMore asks for 1 extra item: if it comes back there are more than `limit` results.
    // Only `limit` items are shown; the extra one only decides if "Search for more" shows.
    const fetchAsyncOptions = async (query: string) => {
        if (!asyncUrl) return;
        try {
            const res = await api.get(asyncUrl, {
                params: { search: query, limit: loadMore ? limit + 1 : limit }
            });
            const received = Array.isArray(res.data) ? res.data : [];
            setAsyncOptions(loadMore ? received.slice(0, limit) : received);
            setHasNextPage(loadMore && received.length > limit);
        } catch (err) {
            console.error("Failed to fetch async options", err);
        }
    };

    // Load initial label on mount/value change
    useEffect(() => {
        if (asyncUrl && value !== undefined && value !== null && value !== "" && !isMulti) {
            if (valueKey && labelKey && valueKey === labelKey) {
                setInitialLabel(String(value));
                return;
            }
            const currentOpts = asyncOptions.length > 0 ? asyncOptions : (options || []);
            const existing = currentOpts.find(o => String(getOptionValue(o)) === String(value));
            if (existing) {
                setInitialLabel(getOptionLabel(existing));
                return;
            }

            setInitialLoading(true);
            api.get(asyncUrl, { params: { id: value } })
                .then(res => {
                    const data = Array.isArray(res.data) ? res.data : [];
                    // Match by value — some endpoints ignore ?id= and return the full list
                    const match = data.find((o: any) => String(getOptionValue(o)) === String(value));
                    if (match) {
                        setInitialLabel(getOptionLabel(match));
                    } else {
                        setInitialLabel(String(value));
                    }
                })
                .catch(err => {
                    console.error("Failed to fetch initial select label", err);
                    setInitialLabel(String(value));
                })
                .finally(() => {
                    setInitialLoading(false);
                });
        } else {
            setInitialLabel("");
        }
    }, [value, asyncUrl, isMulti]);

    // Load initial multi select labels
    useEffect(() => {
        if (asyncUrl && isMulti && Array.isArray(value) && value.length > 0) {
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
                        console.error("Failed to fetch initial select labels", err);
                    })
                    .finally(() => {
                        setInitialLoading(false);
                    });
            }
        }
    }, [value, asyncUrl, isMulti]);

    // Below searchAfterChars the full list is kept (searched as "")
    const asyncSearch = searchAfterChars > 0 && searchTerm.length < searchAfterChars ? "" : searchTerm;

    // Load options when opened or search term changes
    useEffect(() => {
        if (!isOpen || !asyncUrl) return;

        if (minSearchLength > 0 && asyncSearch.length < minSearchLength) {
            setAsyncOptions([]);
            return;
        }

        // Fetch immediately when opened or search is cleared, debounce when typing
        if (asyncSearch === "") {
            fetchAsyncOptions("");
            return;
        }

        const handler = setTimeout(() => {
            fetchAsyncOptions(asyncSearch);
        }, 300);

        return () => clearTimeout(handler);
    }, [isOpen, asyncSearch, asyncUrl, minSearchLength]);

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

    useEffect(() => {
        setHighlightedIndex(-1);
    }, [searchTerm]);

    const handleSelect = (optValue: any, option?: any) => {
        if (isMulti) {
            const currentValues = Array.isArray(value) ? value : [];
            const newValues = currentValues.some(v => String(v) === String(optValue))
                ? currentValues.filter(v => String(v) !== String(optValue))
                : [...currentValues, optValue];
            // Remember the picked item's name, so its chip keeps the name (not the id)
            // after a new search replaces the list
            if (option !== undefined) {
                setInitialMultiLabels(prev => ({ ...prev, [String(optValue)]: getOptionLabel(option) }));
            }
            onChange(newValues);
        } else {
            onChange(optValue, option);
            setIsOpen(false);
        }
    };

    const toggleDropdown = () => {
        if (disabled) return;
        if (!isOpen) updatePosition();
        setIsOpen(!isOpen);
    };

    const handleMouseDown = (e: React.MouseEvent) => {
        if (disabled) return;
        e.preventDefault();
        toggleDropdown();

        if (!isOpen) {
            setTimeout(() => {
                if (searchable && searchInputRef.current) {
                    searchInputRef.current.focus();
                }
            }, 50);
        }
    };

    const handleFocus = () => {
        if (!disabled && !isOpen) {
            updatePosition();
            setIsOpen(true);
        }
    };

    const handleBlur = (e: React.FocusEvent) => {
        if (dropdownRef.current && !dropdownRef.current.contains(e.relatedTarget as Node)) {
            const portal = document.getElementById('select-dropdown-portal');
            if (portal && !portal.contains(e.relatedTarget as Node)) {
                setIsOpen(false);
            } else if (!portal) {
                setIsOpen(false);
            }
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (disabled) return;
        if (!isOpen) {
            if (e.key === "Enter" || e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                setIsOpen(true);
            }
            return;
        }

        switch (e.key) {
            case "ArrowDown":
                e.preventDefault();
                setHighlightedIndex(prev =>
                    prev < visibleOptions.length - 1 ? prev + 1 : prev
                );
                break;
            case "ArrowUp":
                e.preventDefault();
                setHighlightedIndex(prev => prev > 0 ? prev - 1 : prev);
                break;
            case "Enter":
                if (highlightedIndex >= 0 && highlightedIndex < visibleOptions.length) {
                    e.preventDefault();
                    const opt = visibleOptions[highlightedIndex];
                    handleSelect(getOptionValue(opt), opt);
                } else {
                    setIsOpen(false);
                }
                break;
            case "Escape":
                e.preventDefault();
                e.stopPropagation();
                setIsOpen(false);
                break;
            case "Tab":
                setIsOpen(false);
                break;
        }
    };

    useEffect(() => {
        if (highlightedIndex >= 0 && optionsListRef.current) {
            const highlightedEl = optionsListRef.current.children[highlightedIndex] as HTMLElement;
            if (highlightedEl) {
                highlightedEl.scrollIntoView({ block: "nearest" });
            }
        }
    }, [highlightedIndex]);

    const isSelected = (optValue: any) => {
        if (isMulti) {
            return Array.isArray(value) && value.some((v) => String(v) === String(optValue));
        }
        return String(value) === String(optValue);
    };

    const renderDisplay = () => {
        if (isMulti && Array.isArray(value) && value.length > 0) {
            return (
                <div className={`flex ${multiLine ? 'flex-wrap' : 'flex-nowrap overflow-hidden'} gap-1`}>
                    {value.map(val => {
                        const opt = activeOptions.find(o => String(getOptionValue(o)) === String(val));
                        const labelText = opt ? getOptionLabel(opt) : (initialMultiLabels[String(val)] || val);
                        return (
                            <span key={val} className="flex shrink-0 items-center bg-primary-soft text-primary px-1.5 py-0.5 rounded text-[length:var(--font-size-xs)] font-medium border border-primary/20">
                                {labelText}
                                <span
                                    role="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleSelect(val);
                                    }}
                                    className="ml-1 hover:bg-primary/20 rounded cursor-pointer inline-flex items-center"
                                    tabIndex={-1}
                                >
                                    <X className="w-3 h-3" size={12} />
                                </span>
                            </span>
                        );
                    })}
                </div>
            );
        }

        const selectedOption = activeOptions.find((opt) => {
            const optVal = getOptionValue(opt);
            if (optVal === null || optVal === undefined || value === null || value === undefined) {
                return optVal === value;
            }
            return String(optVal) === String(value);
        });
        if (selectedOption) {
            return <div className={multiLine ? "" : "truncate"}>{getOptionLabel(selectedOption)}</div>;
        }
        if (initialLoading) {
            return <span className="text-ink-light block truncate">Loading...</span>;
        }
        if (initialLabel) {
            return <div className={multiLine ? "" : "truncate"}>{initialLabel}</div>;
        }

        return <span className="text-ink-light block truncate">{placeholder || "Select option"}</span>;
    };

    return (
        <div className={`relative ${className}`} ref={dropdownRef} onKeyDown={handleKeyDown} onBlur={handleBlur}>
            {label && (
                <label className="block text-[length:var(--font-size-base)] font-semibold text-ink mb-1">
                    {label} {required && <span className="text-danger">*</span>}
                </label>
            )}

            <div className="relative w-full flex items-center">
                {Icon && (
                    <div className={`absolute ${size === "sm" ? "left-[5px]" : size === "lg" ? "left-3" : "left-[7px]"} ${multiLine ? "top-[7px]" : "top-1/2 -translate-y-1/2"} text-ink-light pointer-events-none flex items-center`}>
                        <Icon size={size === "sm" ? 14 : size === "lg" ? 18 : 16} strokeWidth={2} className="mr-[2px]" />
                    </div>
                )}
                <button
                    ref={buttonRef}
                    type="button"
                    onMouseDown={handleMouseDown}
                    onFocus={handleFocus}
                    disabled={disabled}
                    className={`w-full border rounded flex ${multiLine ? 'items-start' : 'items-center'} justify-between transition-all focus:outline-none cursor-pointer
                        ${size === "sm" ? "min-h-[24px] py-0 text-[length:var(--font-size-sm)]" : size === "lg" ? "min-h-[42px] py-2 text-[length:var(--font-size-lg)]" : "min-h-[30px] py-0.5 text-[length:var(--font-size-base)]"}
                        ${Icon ? (size === "sm" ? "pl-[27px] pr-[4px]" : size === "lg" ? "pl-10 pr-3" : "pl-[31px] pr-[6px]") : (size === "sm" ? "pl-2 pr-[4px]" : size === "lg" ? "pl-4 pr-3" : "pl-3 pr-[6px]")}
                        ${disabled
                            ? "bg-surface-muted border-line-input text-ink-light cursor-not-allowed"
                            : error
                                ? "bg-white border-danger text-ink focus:ring-danger/20"
                                : "bg-white border-line-input text-ink hover:border-line-input-hover focus:ring-2 focus:ring-primary/15 focus:border-primary"
                        }`}
                >
                    <div className="flex-1 text-left overflow-hidden">
                        {renderDisplay()}
                    </div>
                    <div className="flex items-center gap-1 shrink-0 ml-1.5">
                        {clearable && value && !isMulti && !disabled && (
                            <span
                                role="button"
                                tabIndex={-1}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onChange("");
                                }}
                                className="p-1 rounded text-ink-light hover:bg-surface-page hover:text-ink transition-colors cursor-pointer inline-flex items-center"
                                title="Clear selection"
                            >
                                <X size={14} />
                            </span>
                        )}
                        <ChevronDown className={`shrink-0 ${multiLine ? 'mt-[2px]' : ''} text-ink-muted transition-transform duration-150 ${isOpen ? "rotate-180" : ""}`} size={size === "sm" ? 14 : 16} />
                    </div>
                </button>
            </div>
            {error && <p className="mt-1 text-[length:var(--font-size-sm)] text-danger animate-message-in">{error}</p>}

            {mounted && dropdownPos && createPortal(
                <div
                    id="select-dropdown-portal"
                    className={`fixed bg-white border border-line rounded-dropdown shadow-sm z-[99999] overflow-hidden transition-all duration-150 ease-out transform ${dropdownPos.isUpwards
                        ? "flex flex-col-reverse origin-bottom"
                        : "flex flex-col origin-top"
                        } ${active
                            ? "opacity-100 scale-100 translate-y-0"
                            : `opacity-0 scale-95 ${dropdownPos.isUpwards ? "translate-y-1" : "-translate-y-1"} pointer-events-none`
                        }`}
                    style={{
                        top: dropdownPos.isUpwards ? 'auto' : `${dropdownPos.top}px`,
                        bottom: dropdownPos.isUpwards ? `${window.innerHeight - dropdownPos.top}px` : 'auto',
                        left: `${dropdownPos.left}px`,
                        width: `${dropdownPos.width}px`
                    }}
                    onBlur={handleBlur}
                    onMouseDown={(e) => e.stopPropagation()}
                >
                    {searchable && (
                        <div className={`${size === "sm" ? "p-1" : "p-1.5"} bg-surface-subtle ${dropdownPos.isUpwards ? "border-t" : "border-b"} border-line`}>
                            <div className="relative">
                                <Search className={`absolute ${size === "sm" ? "left-1.5" : "left-2"} top-1/2 -translate-y-1/2 text-ink-light`} size={size === "sm" ? 12 : 14} />
                                <input
                                    ref={searchInputRef}
                                    type="text"
                                    className={`w-full bg-white border border-line-input rounded ${size === "sm" ? "h-6 pl-6 pr-1.5 text-[length:var(--font-size-sm)]" : "h-[30px] pl-8 pr-2 text-[length:var(--font-size-base)]"} focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-line-focus`}
                                    placeholder="Search options..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    onMouseDown={(e) => e.stopPropagation()}
                                    onKeyDown={(e) => {
                                        if (e.key === "Tab") {
                                            setIsOpen(false);
                                            buttonRef.current?.focus();
                                        }
                                    }}
                                />
                            </div>
                        </div>
                    )}
                    <div className="max-h-[240px] overflow-y-auto custom-scrollbar flex-1" ref={optionsListRef}>
                        {minSearchLength > 0 && searchTerm.length < minSearchLength ? (
                            <div className={`${size === "sm" ? "px-2 py-1.5 text-[length:var(--font-size-sm)]" : "px-3 py-2 text-[length:var(--font-size-base)]"} text-center text-ink-muted`}>
                                Type atleast {minSearchLength} characters to search...
                            </div>
                        ) : visibleOptions.length > 0 ? (
                            <>
                                {visibleOptions.map((option, index) => {
                                    const optValue = getOptionValue(option);
                                    const optLabel = getOptionLabel(option);
                                    const isOptSelected = isSelected(optValue);
                                    const isHighlighted = index === highlightedIndex;
                                    const OptIcon = typeof option === "object" ? (option as SelectOption).icon : null;

                                    return (
                                        <button
                                            key={index}
                                            type="button"
                                            tabIndex={-1}
                                            className={`w-full text-left ${size === "sm" ? "px-2 py-1.5 text-[length:var(--font-size-sm)] gap-1.5" : "p-2 text-[length:var(--font-size-base)] gap-2"} flex items-center justify-between font-medium transition-colors border-b border-line/70 last:border-b-0
                                                ${isHighlighted ? "bg-dropdown-hover text-primary" : "text-ink hover:bg-surface-subtle"}
                                                ${isOptSelected ? "text-primary bg-primary-soft" : ""}
                                            `}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleSelect(optValue, option);
                                            }}
                                            onMouseEnter={() => setHighlightedIndex(index)}
                                        >
                                            <div className={`flex items-center ${size === "sm" ? "gap-1.5" : "gap-2"} min-w-0`}>
                                                {showOptionIcon && (OptIcon ? <OptIcon size={size === "sm" ? 12 : 14} className="text-ink-muted shrink-0" /> : <ChevronRight size={size === "sm" ? 12 : 14} className="text-ink-light shrink-0" />)}
                                                <div className="flex flex-col min-w-0">
                                                    <span className="break-words leading-tight">{optLabel}</span>
                                                    {getOptionDescription(option) && (
                                                        <span className={`${size === "sm" ? "text-[length:var(--font-size-xs)]" : "text-[length:var(--font-size-sm)]"} text-ink-muted font-normal truncate opacity-80 leading-tight mt-0.5`}>
                                                            {getOptionDescription(option)}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            {isOptSelected && <Check size={size === "sm" ? 12 : 14} className="text-primary shrink-0" />}
                                        </button>
                                    );
                                })}
                                {loadMore && asyncUrl ? (
                                    // Text only (not clickable), shown only when there are more than `limit` results
                                    hasNextPage && (
                                        <div className={`${size === "sm" ? "px-2 py-0.5 text-[length:var(--font-size-2xs)]" : "px-3 py-1 text-[length:var(--font-size-xs)]"} text-center text-black bg-surface-subtle border-t border-line font-medium sticky bottom-0`}>
                                            Search for more
                                        </div>
                                    )
                                ) : (
                                    hasMoreOptions && (
                                        <div className={`${size === "sm" ? "px-2 py-0.5 text-[length:var(--font-size-2xs)]" : "px-3 py-1 text-[length:var(--font-size-xs)]"} text-center text-ink-muted bg-surface-subtle border-t border-line font-medium sticky bottom-0`}>
                                            Search for more options...
                                        </div>
                                    )
                                )}
                            </>
                        ) : (
                            <div className={`${size === "sm" ? "px-1 py-1.5 text-[length:var(--font-size-sm)]" : "px-1 py-2 text-[length:var(--font-size-base)]"} text-center text-ink-muted`}>No results found</div>
                        )}
                    </div>
                </div>,
                document.body
            )}
        </div>
    );
});

export { Select };

