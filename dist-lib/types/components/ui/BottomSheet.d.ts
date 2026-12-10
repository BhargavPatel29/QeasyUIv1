import React from "react";
interface BottomSheetProps {
    isOpen: boolean;
    onClose: () => void;
    title?: React.ReactNode;
    children: React.ReactNode;
    footer?: React.ReactNode;
    maxHeight?: string;
    closeOnBackdropClick?: boolean;
    fullScreen?: boolean;
    placement?: SheetPlacement;
    fullWidth?: boolean;
}
export type SheetPlacement = "bottom" | "top" | "left" | "right";
export declare const triggerProgrammaticBack: () => void;
declare const BottomSheet: React.FC<BottomSheetProps>;
export { BottomSheet };
export default BottomSheet;
