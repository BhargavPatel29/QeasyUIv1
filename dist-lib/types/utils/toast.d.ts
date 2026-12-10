import type { ReactNode } from "react";
import { type ToastPosition } from "react-hot-toast";
import { type ToastAppearance, type ToastType } from "../components/ui/Toaster";
export interface ShowToastOptions {
    type?: ToastType;
    description?: ReactNode;
    appearance?: ToastAppearance;
    action?: {
        label: string;
        onClick: () => void;
    };
    time?: string;
    closable?: boolean;
    duration?: number;
    position?: ToastPosition;
    id?: string;
}
export declare const showToast: (title: ReactNode, options?: ShowToastOptions) => string;
export declare const showPromiseToast: <T>(promise: Promise<T>, messages: {
    loading: ReactNode;
    success: ReactNode;
    error: ReactNode;
}, options?: Omit<ShowToastOptions, "type" | "id">) => Promise<T>;
export declare const dismissAllToasts: () => void;
