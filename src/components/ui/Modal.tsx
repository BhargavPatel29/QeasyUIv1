import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { useOverlayTransition, type OverlayPhase } from "@/hooks/useOverlayTransition";

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: React.ReactNode;
    children: React.ReactNode;
    footer?: React.ReactNode;
    maxWidth?: string;
    noPadding?: boolean;
    allowOverflow?: boolean;
    closeOnBackdropClick?: boolean;
    position?: "center" | "top" | "bottom";
    compact?: boolean;
    className?: string;
}

let pushedHistoryCount = 0;
let programmaticBackCount = 0;

interface ActiveModal {
    id: string;
    onClose: () => void;
}

let activeModalsStack: ActiveModal[] = [];
let isPopStateListenerAttached = false;
let syncScheduled = false;

const handleGlobalPopState = () => {
    if (programmaticBackCount > 0) {
        programmaticBackCount--;
        return;
    }
    if (pushedHistoryCount > 0) {
        pushedHistoryCount--;
    }
    const topModal = activeModalsStack[activeModalsStack.length - 1];
    if (topModal) {
        topModal.onClose();
    }
};

const ensurePopStateListener = () => {
    if (!isPopStateListenerAttached && typeof window !== "undefined") {
        window.addEventListener("popstate", handleGlobalPopState);
        isPopStateListenerAttached = true;
    }
};

export const triggerProgrammaticBack = () => {
    programmaticBackCount++;
    if (pushedHistoryCount > 0) {
        pushedHistoryCount--;
    }
    history.back();
    setTimeout(() => {
        if (programmaticBackCount > 0) programmaticBackCount--;
    }, 300);
};

const syncHistory = () => {
    const targetCount = activeModalsStack.length;

    if (targetCount > pushedHistoryCount) {
        const diff = targetCount - pushedHistoryCount;
        for (let i = 0; i < diff; i++) {
            history.pushState({ modal: true }, "");
            pushedHistoryCount++;
        }
    } else if (pushedHistoryCount > targetCount) {
        // A button in the modal navigated to another page before closing it: the modal's history entry is no
        // longer on top, so history.back() would undo that navigation — just forget the entry instead.
        if (!history.state?.modal) {
            pushedHistoryCount = targetCount;
            return;
        }
        const diff = pushedHistoryCount - targetCount;
        for (let i = 0; i < diff; i++) {
            triggerProgrammaticBack();
        }
    }
};

const scheduleHistorySync = () => {
    if (syncScheduled) return;
    syncScheduled = true;
    Promise.resolve().then(() => {
        syncScheduled = false;
        syncHistory();
    });
};

/**
 * Same animation as every popup: 150ms ease-out, fade + scale .95 -> 1, 4px -> 0.
 */
const MODAL_EXIT_MS = 150;
const BACKDROP_CLASSES: Record<OverlayPhase, string> = {
    from: "opacity-0",
    open: "transition-opacity duration-150 ease-out motion-reduce:transition-none opacity-100",
    closing: "transition-opacity duration-150 ease-out motion-reduce:transition-none opacity-0 pointer-events-none",
};
const PANEL_CLASSES: Record<OverlayPhase, string> = {
    from: "opacity-0 scale-95 translate-y-1",
    open: "transition-[opacity,scale,translate] duration-150 ease-out motion-reduce:transition-none opacity-100 scale-100 translate-y-0",
    closing: "transition-[opacity,scale,translate] duration-150 ease-out motion-reduce:transition-none opacity-0 scale-95 translate-y-1 pointer-events-none",
};

// Same corners as Detail Modal (--radius-detail-modal in index.css)
const POPUP_RADIUS = "var(--radius-detail-modal)";
const POPUP_TOP_CORNERS: React.CSSProperties = { borderTopLeftRadius: POPUP_RADIUS, borderTopRightRadius: POPUP_RADIUS };
const POPUP_BOTTOM_CORNERS: React.CSSProperties = { borderBottomLeftRadius: POPUP_RADIUS, borderBottomRightRadius: POPUP_RADIUS };

const Modal: React.FC<ModalProps> = ({
    isOpen, 
    onClose, 
    title, 
    children, 
    footer, 
    maxWidth = "max-w-md", 
    noPadding = false,
    allowOverflow = false,
    closeOnBackdropClick = true,
    position = "center",
    compact = false,
    className = ""
}) => {
    const modalRef = useRef<HTMLDivElement>(null);
    const modalIdRef = useRef<string>("");
    if (!modalIdRef.current) {
        modalIdRef.current = Math.random().toString(36).substring(2, 9);
    }

    const onCloseRef = useRef(onClose);
    useEffect(() => {
        onCloseRef.current = onClose;
    }, [onClose]);

    const { shouldRender, phase, requestClose: handleClose } = useOverlayTransition(isOpen, onClose, MODAL_EXIT_MS);

    const handleBackdropClick = () => {
        if (closeOnBackdropClick) handleClose();
    };

    useEffect(() => {
        ensurePopStateListener();

        if (isOpen) {
            const modalId = modalIdRef.current;
            const existingIndex = activeModalsStack.findIndex((m) => m.id === modalId);
            if (existingIndex === -1) {
                activeModalsStack.push({
                    id: modalId,
                    onClose: () => {
                        if (closeOnBackdropClick) {
                            onCloseRef.current();
                        }
                    },
                });
            }

            scheduleHistorySync();

            const handleEscape = (e: KeyboardEvent) => {
                if (e.key === "Escape" && closeOnBackdropClick) handleClose();
            };

            const originalOverflow = document.body.style.overflow;
            document.body.style.overflow = "hidden";
            window.addEventListener("keydown", handleEscape);

            return () => {
                document.body.style.overflow = originalOverflow || "unset";
                window.removeEventListener("keydown", handleEscape);

                const idx = activeModalsStack.findIndex((m) => m.id === modalId);
                if (idx !== -1) {
                    activeModalsStack.splice(idx, 1);
                }

                scheduleHistorySync();
            };
        }
    }, [isOpen, closeOnBackdropClick]);

    if (!shouldRender) return null;

    return createPortal(
        // No backdrop blur: over a transformed BottomSheet it makes Chrome draw a mirrored copy of the background
        <div className={`fixed inset-0 z-[100] flex ${{ center: "items-center", top: "items-start", bottom: "items-end" }[position]} justify-center p-4 ${phase === "closing" ? "pointer-events-none" : ""}`}>
            <div className={`fixed inset-0 bg-surface-dark/40 ${BACKDROP_CLASSES[phase]}`} onClick={handleBackdropClick} />
            <div
                ref={modalRef}
                className={`relative w-full ${maxWidth} bg-white shadow-sm border border-line-input flex flex-col max-h-[calc(100vh-2rem)] sm:max-h-[calc(100vh-4rem)] ${PANEL_CLASSES[phase]} ${className}`}
                style={{ borderRadius: POPUP_RADIUS }}
                role="dialog"
                aria-modal="true"
            >
                {/* Same header height as Detail Modal & Bottom Sheet (--detail-modal-header-height in index.css) */}
                <div
                    className={`${compact ? "pl-3 pr-2" : "pl-4 pr-2"} border-b border-line flex items-center justify-between bg-surface-muted shrink-0`}
                    style={{ height: "var(--detail-modal-header-height)", ...POPUP_TOP_CORNERS }}
                >
                    <h2 className="text-[length:var(--font-size-md)] font-semibold text-ink-heading">{title}</h2>
                    <button onClick={handleClose} className="p-1 text-ink-muted hover:bg-surface-tint hover:text-ink rounded cursor-pointer transition-colors">
                        <X size={18} />
                    </button>
                </div>
                <div className={`${noPadding ? "p-0" : compact ? "px-3 py-2.5" : "p-4"} text-[length:var(--font-size-base)] text-ink flex-1 relative ${allowOverflow ? "overflow-visible z-10" : "overflow-y-auto z-0"}`}
                    style={footer ? undefined : POPUP_BOTTOM_CORNERS}
                >
                    {children}
                </div>
                {/* Footer: same space on all sides as Detail Modal (--detail-modal-footer-padding in index.css) */}
                {footer && (
                    <div
                        className="border-t border-line bg-surface-subtle flex items-center justify-end gap-2 shrink-0"
                        style={{ padding: "var(--detail-modal-footer-padding)", ...POPUP_BOTTOM_CORNERS }}
                    >
                        {footer}
                    </div>
                )}
            </div>
        </div>,
        document.body,
    );
};

export default Modal;

