import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { useOverlayTransition, type OverlayPhase } from "@/hooks/useOverlayTransition";

interface BottomSheetProps {
    isOpen: boolean;
    onClose: () => void;
    title?: React.ReactNode;
    children: React.ReactNode;
    footer?: React.ReactNode;
    maxHeight?: string;
    closeOnBackdropClick?: boolean;
    fullScreen?: boolean;
    placement?: SheetPlacement; // Side it opens from (default "bottom")
    fullWidth?: boolean; // Top/bottom sheet takes the whole screen width (no 400px limit on desktop)
}

export type SheetPlacement = "bottom" | "top" | "left" | "right";

let pushedHistoryCount = 0;
let programmaticBackCount = 0;

interface ActiveSheet {
    id: string;
    onClose: () => void;
}

let activeSheetsStack: ActiveSheet[] = [];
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
    const topSheet = activeSheetsStack[activeSheetsStack.length - 1];
    if (topSheet) {
        topSheet.onClose();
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
    const targetCount = activeSheetsStack.length;

    if (targetCount > pushedHistoryCount) {
        const diff = targetCount - pushedHistoryCount;
        for (let i = 0; i < diff; i++) {
            history.pushState({ bottomSheet: true }, "");
            pushedHistoryCount++;
        }
    } else if (pushedHistoryCount > targetCount) {
        // A button in the sheet navigated to another page before closing it: the sheet's history entry is no
        // longer on top, so history.back() would undo that navigation — just forget the entry instead.
        if (!history.state?.bottomSheet) {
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

/** 150ms ease-out slide up and down. */
const SHEET_EXIT_MS = 150;
const SHEET_BACKDROP_CLASSES: Record<OverlayPhase, string> = {
    from: "opacity-0",
    open: "transition-opacity duration-150 ease-out motion-reduce:transition-none opacity-100",
    closing: "transition-opacity duration-150 ease-out motion-reduce:transition-none opacity-0 pointer-events-none",
};
const SHEET_PANEL_CLASSES: Record<OverlayPhase, string> = {
    from: "translate-y-full",
    open: "transition-transform duration-150 ease-out motion-reduce:transition-none translate-y-0",
    closing: "transition-transform duration-150 ease-out motion-reduce:transition-none translate-y-full pointer-events-none",
};

// Same slide, from the other sides
const SHEET_PANEL_CLASSES_BY_PLACEMENT: Record<SheetPlacement, Record<OverlayPhase, string>> = {
    bottom: SHEET_PANEL_CLASSES,
    top: {
        from: "-translate-y-full",
        open: "transition-transform duration-150 ease-out motion-reduce:transition-none translate-y-0",
        closing: "transition-transform duration-150 ease-out motion-reduce:transition-none -translate-y-full pointer-events-none",
    },
    left: {
        from: "-translate-x-full",
        open: "transition-transform duration-150 ease-out motion-reduce:transition-none translate-x-0",
        closing: "transition-transform duration-150 ease-out motion-reduce:transition-none -translate-x-full pointer-events-none",
    },
    right: {
        from: "translate-x-full",
        open: "transition-transform duration-150 ease-out motion-reduce:transition-none translate-x-0",
        closing: "transition-transform duration-150 ease-out motion-reduce:transition-none translate-x-full pointer-events-none",
    },
};

const SHEET_CONTAINER_CLASSES: Record<SheetPlacement, string> = {
    bottom: "items-end justify-center",
    top: "items-start justify-center",
    left: "items-stretch justify-start",
    right: "items-stretch justify-end",
};

// Same corners as Detail Modal (--radius-detail-modal in index.css). Side sheets keep straight corners.
const SHEET_RADIUS = "var(--radius-detail-modal)";
const TOP_CORNERS: React.CSSProperties = { borderTopLeftRadius: SHEET_RADIUS, borderTopRightRadius: SHEET_RADIUS };
const BOTTOM_CORNERS: React.CSSProperties = { borderBottomLeftRadius: SHEET_RADIUS, borderBottomRightRadius: SHEET_RADIUS };
const SHEET_CORNERS: Record<SheetPlacement, React.CSSProperties | undefined> = {
    bottom: TOP_CORNERS,
    top: BOTTOM_CORNERS,
    left: undefined,
    right: undefined,
};

const SHEET_BORDER_CLASSES: Record<SheetPlacement, string> = {
    bottom: "border-t border-x border-line",
    top: "border-b border-x border-line",
    left: "border-r border-line",
    right: "border-l border-line",
};

const BottomSheet: React.FC<BottomSheetProps> = ({
    isOpen,
    onClose,
    title,
    children,
    footer,
    maxHeight = "90vh",
    closeOnBackdropClick = true,
    fullScreen = false,
    placement = "bottom",
    fullWidth = false,
}) => {
    const sheetIdRef = useRef<string>("");
    if (!sheetIdRef.current) {
        sheetIdRef.current = Math.random().toString(36).substring(2, 9);
    }

    const onCloseRef = useRef(onClose);
    useEffect(() => {
        onCloseRef.current = onClose;
    }, [onClose]);

    const { shouldRender, phase, requestClose: handleClose } = useOverlayTransition(isOpen, onClose, SHEET_EXIT_MS);

    useEffect(() => {
        ensurePopStateListener();

        if (isOpen) {
            const sheetId = sheetIdRef.current;
            const existingIndex = activeSheetsStack.findIndex((s) => s.id === sheetId);
            if (existingIndex === -1) {
                activeSheetsStack.push({
                    id: sheetId,
                    onClose: () => onCloseRef.current(),
                });
            }

            scheduleHistorySync();

            const onKeyDown = (e: KeyboardEvent) => {
                if (e.key === "Escape" && closeOnBackdropClick) handleClose();
            };

            const originalOverflow = document.body.style.overflow;
            document.body.style.overflow = "hidden";
            window.addEventListener("keydown", onKeyDown);

            return () => {
                document.body.style.overflow = originalOverflow || "unset";
                window.removeEventListener("keydown", onKeyDown);

                const idx = activeSheetsStack.findIndex((s) => s.id === sheetId);
                if (idx !== -1) {
                    activeSheetsStack.splice(idx, 1);
                }

                scheduleHistorySync();
            };
        }
    }, [isOpen, closeOnBackdropClick]);

    if (!shouldRender) return null;

    const portalTarget = typeof document !== "undefined" ? document.body : null;

    if (!portalTarget) return null;

    const isSide = placement === "left" || placement === "right";
    // Handle only when there is no title, so a titled sheet starts with the header like Detail Modal
    const showHandle = placement === "bottom" && !fullScreen && title === undefined;
    const roundHeaderTop = placement === "bottom" && !fullScreen && !fullWidth;

    const heightStyle = isSide ? undefined : fullScreen ? { height: "100%" } : { maxHeight };
    const cornerStyle = fullScreen || fullWidth ? undefined : SHEET_CORNERS[placement];
    const borderClass = fullScreen ? (isSide ? "" : "border-x border-line") : SHEET_BORDER_CLASSES[placement];
    const sizeClass = isSide ? (fullScreen ? "h-full w-full" : "h-full w-[85%] max-w-[360px]") : fullWidth ? "w-full" : "w-full md:max-w-[400px]";

    return createPortal(
        <div className={`fixed inset-0 z-[3000] flex ${SHEET_CONTAINER_CLASSES[placement]} overflow-hidden ${phase === "closing" ? "pointer-events-none" : "pointer-events-auto"}`}>
            {/* Backdrop */}
            <div
                className={`absolute inset-0 bg-surface-dark/50 pointer-events-auto ${SHEET_BACKDROP_CLASSES[phase]}`}
                onClick={closeOnBackdropClick ? handleClose : undefined}
            />

            {/* Sheet */}
            <div
                role="dialog"
                aria-modal="true"
                style={{ ...heightStyle, ...cornerStyle }}
                className={`relative ${sizeClass} bg-white ${borderClass} shadow-sm flex flex-col pointer-events-auto ${SHEET_PANEL_CLASSES_BY_PLACEMENT[placement][phase]}`}
            >
                {/* Drag Handle */}
                {showHandle && (
                    <div className="flex justify-center pt-3 pb-1 shrink-0">
                        <div className="w-10 h-1 rounded-full bg-line" />
                    </div>
                )}

                {/* Header */}
                {title !== undefined && (
                    // Same header as Detail Modal (height from --detail-modal-header-height in index.css)
                    <div className={`h-[var(--detail-modal-header-height)] pl-4 pr-2 border-b border-line flex items-center justify-between bg-surface-muted shrink-0`}
                        style={roundHeaderTop ? TOP_CORNERS : undefined}
                    >
                        <h2 className="text-[length:var(--font-size-md)] font-semibold text-ink-heading">{title}</h2>
                        <button
                            onClick={handleClose}
                            className="p-1 text-ink-muted hover:bg-surface-tint hover:text-ink rounded cursor-pointer transition-colors"
                        >
                            <X size={18} />
                        </button>
                    </div>
                )}

                {/* Content */}
                <div className="flex-1 overflow-y-auto overscroll-contain px-3 py-3">
                    {children}
                </div>

                {/* Footer */}
                {footer && (
                    <div className="px-3 py-3 border-t border-line bg-surface-subtle flex items-center justify-end gap-3 shrink-0">
                        {footer}
                    </div>
                )}
            </div>
        </div>,
        portalTarget
    );
};

export { BottomSheet };
export default BottomSheet;
