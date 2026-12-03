import type { ReactNode } from "react";
import toast, { type ToastPosition } from "react-hot-toast";
import { ToastCard, type ToastAppearance, type ToastType } from "@/components/ui/Toaster";

export interface ShowToastOptions {
    type?: ToastType;
    description?: ReactNode;
    appearance?: ToastAppearance;
    action?: { label: string; onClick: () => void };
    time?: string; // Shown in the header appearance
    closable?: boolean;
    duration?: number; // Milliseconds; Infinity keeps it until closed
    position?: ToastPosition;
    id?: string; // Same id replaces the toast already shown
}

// Shows a toast message and returns its id
export const showToast = (title: ReactNode, options: ShowToastOptions = {}) => {
    const { type = "default", duration = type === "loading" ? Infinity : 3000, position, id, ...cardProps } = options;

    return toast.custom(
        (t) => <ToastCard toast={t} type={type} title={title} onClose={() => toast.dismiss(t.id)} {...cardProps} />,
        { duration, position, id }
    );
};

// Loading toast that turns into success or error when the work ends
export const showPromiseToast = <T,>(
    promise: Promise<T>,
    messages: { loading: ReactNode; success: ReactNode; error: ReactNode },
    options: Omit<ShowToastOptions, "type" | "id"> = {}
) => {
    const id = showToast(messages.loading, { ...options, type: "loading" });
    promise.then(
        () => showToast(messages.success, { ...options, type: "success", id }),
        () => showToast(messages.error, { ...options, type: "error", id })
    );
    return promise;
};

export const dismissAllToasts = () => toast.dismiss();
