import React from "react";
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
export declare const triggerProgrammaticBack: () => void;
declare const Modal: React.FC<ModalProps>;
export default Modal;
