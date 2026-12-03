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
}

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

const BottomSheet: React.FC<BottomSheetProps> = ({
    isOpen,
    onClose,
    title,
    children,
    footer,
    maxHeight = "90vh",
    closeOnBackdropClick = true,
    fullScreen = false,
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

    const portalTarget =
        (typeof document !== "undefined" && document.getElementById("app-portal-container")) ||
        (typeof document !== "undefined" && document.body) ||
        null;

    if (!portalTarget) return null;

    const isAppPortal = portalTarget.id === "app-portal-container";

    const heightStyle = fullScreen ? { height: "100%" } : { maxHeight };
    const roundedClass = fullScreen ? "rounded-t-none" : "rounded-t";
    const borderClass = fullScreen ? "border-x border-[#c3cfda]" : "border-t border-x border-[#c3cfda]";

    return createPortal(
        <div className={`${isAppPortal ? "absolute inset-0" : "fixed inset-0"} z-[3000] flex items-end justify-center overflow-hidden ${phase === "closing" ? "pointer-events-none" : "pointer-events-auto"}`}>
            {/* Backdrop */}
            <div
                className={`absolute inset-0 bg-[#1f2d3d]/50 pointer-events-auto ${SHEET_BACKDROP_CLASSES[phase]}`}
                onClick={closeOnBackdropClick ? handleClose : undefined}
            />

            {/* Sheet */}
            <div
                role="dialog"
                aria-modal="true"
                style={heightStyle}
                className={`relative w-full ${!isAppPortal ? "md:max-w-[400px]" : ""} bg-white ${roundedClass} ${borderClass} shadow-sm flex flex-col pointer-events-auto ${SHEET_PANEL_CLASSES[phase]}`}
            >
                {/* Drag Handle */}
                {!fullScreen && (
                    <div className="flex justify-center pt-3 pb-1 shrink-0">
                        <div className="w-10 h-1 rounded-full bg-[#c3cfda]" />
                    </div>
                )}

                {/* Header */}
                {title !== undefined && (
                    <div className={`px-3 pb-1 border-b border-[#c3cfda] flex items-center justify-between shrink-0 ${fullScreen ? "pt-3" : ""}`}>
                        <h2 className="text-[14px] font-semibold text-[#1f2d3d]">{title}</h2>
                        <button
                            onClick={handleClose}
                            className="p-1.5 text-[#5c6f82] hover:bg-[#f6f9fb] rounded transition-colors cursor-pointer"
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
                    <div className="px-3 py-3 border-t border-[#c3cfda] bg-[#f6f9fb] flex items-center justify-end gap-3 shrink-0">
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
