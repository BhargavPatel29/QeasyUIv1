import React from "react";
import { type Toast } from "react-hot-toast";
export type ToastType = "default" | "success" | "error" | "warning" | "info" | "loading";
export type ToastAppearance = "light" | "soft" | "solid" | "accent" | "dark" | "header";
export interface ToastCardProps {
    toast: Toast;
    type?: ToastType;
    title: React.ReactNode;
    description?: React.ReactNode;
    appearance?: ToastAppearance;
    action?: {
        label: string;
        onClick: () => void;
    };
    closable?: boolean;
    onClose?: () => void;
    time?: string;
}
export declare const ToastCard: React.FC<ToastCardProps>;
export declare const Toaster: React.FC;
export default Toaster;
