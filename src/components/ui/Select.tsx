import React, { useState, useRef, useEffect } from "react";
import { useMountTransition } from "@/hooks/useMountTransition";
import { createPortal } from "react-dom";
import { ChevronDown, Check, Search, ChevronRight, X, type LucideIcon } from "lucide-react";
import api from "@/service";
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
    size = "md", clearable = false, minSearchLength = 0, limit = 20,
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

    // Load options when opened or search term changes
    useEffect(() => {
        if (!isOpen || !asyncUrl) return;

        if (minSearchLength > 0 && searchTerm.length < minSearchLength) {
            setAsyncOptions([]);
            return;
        }

        // Fetch immediately when opened or search is cleared, debounce when typing
        if (searchTerm === "") {
            fetchAsyncOptions("");
            return;
        }

        const handler = setTimeout(() => {
            fetchAsyncOptions(searchTerm);
        }, 300);

        return () => clearTimeout(handler);
    }, [isOpen, searchTerm, asyncUrl, minSearchLength]);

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
                            <span key={val} className="flex shrink-0 items-center bg-[#e8f1fb] text-[#155fb5] px-1.5 py-0.5 rounded text-[11px] font-medium border border-[#155fb5]/20">
                                {labelText}
                                <span
                                    role="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleSelect(val);
                                    }}
                                    className="ml-1 hover:bg-[#155fb5]/20 rounded cursor-pointer inline-flex items-center"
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
            return <span className="text-[#8795a3] block truncate">Loading...</span>;
        }
        if (initialLabel) {
            return <div className={multiLine ? "" : "truncate"}>{initialLabel}</div>;
        }
        
        return <span className="text-[#8795a3] block truncate">{placeholder || "Select option"}</span>;
    };

    return (
        <div className={`relative ${className}`} ref={dropdownRef} onKeyDown={handleKeyDown} onBlur={handleBlur}>
            {label && (
                <label className="block text-[13px] font-semibold text-[#1f2d3d] mb-1">
                    {label} {required && <span className="text-[#c5202b]">*</span>}
                </label>
            )}

            <div className="relative w-full flex items-center">
                {Icon && (
                    <div className={`absolute ${size === "sm" ? "left-[5px]" : size === "lg" ? "left-3" : "left-[7px]"} ${multiLine ? "top-[7px]" : "top-1/2 -translate-y-1/2"} text-[#8795a3] pointer-events-none flex items-center`}>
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
                        ${size === "sm" ? "min-h-[24px] py-0 text-[12px]" : size === "lg" ? "min-h-[42px] py-2 text-[15px]" : "min-h-[30px] py-0.5 text-[13px]"}
                        ${Icon ? (size === "sm" ? "pl-[27px] pr-[4px]" : size === "lg" ? "pl-10 pr-3" : "pl-[31px] pr-[6px]") : (size === "sm" ? "pl-2 pr-[4px]" : size === "lg" ? "pl-4 pr-3" : "pl-3 pr-[6px]")}
                        ${
                            disabled
                                ? "bg-[#eef3f8] border-[#adbdcc] text-[#8795a3] cursor-not-allowed"
                                : error
                                  ? "bg-white border-[#c5202b] text-[#1f2d3d] focus:ring-[#c5202b]/20"
                                  : "bg-white border-[#adbdcc] text-[#1f2d3d] hover:border-[#8fa5ba] focus:ring-2 focus:ring-[#155fb5]/15 focus:border-[#155fb5]"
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
                                className="p-1 rounded text-[#8795a3] hover:bg-[#f3f7fb] hover:text-[#1f2d3d] transition-colors cursor-pointer inline-flex items-center"
                                title="Clear selection"
                            >
                                <X size={14} />
                            </span>
                        )}
                        <ChevronDown className={`shrink-0 ${multiLine ? 'mt-[2px]' : ''} text-[#5c6f82] transition-transform duration-150 ${isOpen ? "rotate-180" : ""}`} size={ size === "sm" ? 14 : 16 } />
                    </div>
                </button>
            </div>
            {error && <p className="mt-1 text-[12px] text-[#c5202b] animate-in fade-in slide-in-from-top-1 duration-150 ease-out">{error}</p>}

            {mounted && dropdownPos && createPortal(
                <div 
                  id="select-dropdown-portal"
                  className={`fixed bg-white border border-[#c3cfda] rounded shadow-sm z-[99999] overflow-hidden transition-all duration-150 ease-out transform ${
                    dropdownPos.isUpwards 
                      ? "flex flex-col-reverse origin-bottom" 
                      : "flex flex-col origin-top"
                  } ${
                    active
                      ? "opacity-100 scale-100 translate-y-0"
                      : `opacity-0 scale-95 ${dropdownPos.isUpwards ? "-translate-y-1" : "translate-y-1"} pointer-events-none`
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
                        <div className={`p-2.5 bg-[#f6f9fb] ${dropdownPos.isUpwards ? "border-t" : "border-b"} border-[#c3cfda]`}>
                            <div className="relative">
                                <Search className="absolute left-2 top-1/2 -translate-y-1/2 text-[#8795a3]" size={14} />
                                <input
                                    ref={searchInputRef}
                                    type="text"
                                    className="w-full bg-white border border-[#adbdcc] rounded h-[30px] pl-8 pr-2 text-[13px] focus:outline-none focus:ring-2 focus:ring-[#155fb5]/20 focus:border-[#155fb5]"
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
                            <div className="px-3 py-2 text-center text-[13px] text-[#5c6f82]">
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
                                            className={`w-full text-left p-2.5 text-[13px] flex items-center justify-between gap-2 transition-colors border-b border-[#c3cfda]/50 last:border-b-0
                                                ${isHighlighted ? "bg-[#e8f1fb] text-[#155fb5]" : "text-[#1f2d3d] hover:bg-[#f6f9fb]"}
                                                ${isOptSelected ? "font-semibold text-[#155fb5] bg-[#e8f1fb]" : ""}
                                            `}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                handleSelect(optValue, option);
                                            }}
                                            onMouseEnter={() => setHighlightedIndex(index)}
                                        >
                                            <div className="flex items-center gap-2 min-w-0">
                                                {showOptionIcon && (OptIcon ? <OptIcon size={14} className="text-[#5c6f82] shrink-0" /> : <ChevronRight size={14} className="text-[#8795a3] shrink-0" />)}
                                                <div className="flex flex-col min-w-0">
                                                    <span className="break-words leading-tight">{optLabel}</span>
                                                    {getOptionDescription(option) && (
                                                        <span className="text-[12px] text-[#5c6f82] font-normal truncate opacity-80 leading-tight mt-0.5">
                                                            {getOptionDescription(option)}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            {isOptSelected && <Check size={14} className="text-[#155fb5] shrink-0" />}
                                        </button>
                                    );
                                })}
                                {hasMoreOptions && (
                                    <div className="px-3 py-1 text-center text-[11px] text-[#5c6f82] bg-[#f6f9fb] border-t border-[#c3cfda] font-medium sticky bottom-0">
                                        Search for more options...
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="px-1 py-2 text-center text-[13px] text-[#5c6f82]">No results found</div>
                        )}
                    </div>
                </div>,
                document.body
            )}
        </div>
    );
});

export { Select };

