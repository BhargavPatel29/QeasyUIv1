import { useState, useLayoutEffect } from "react";

/**
 * Keeps a popup mounted while its close transition runs.
 * - mounted → render the popup
 * - active  → apply the "open" classes (opacity-100 scale-100 ...)
 * On open the popup mounts first and turns active on the next frame, so the open transition plays;
 * on close it turns inactive and unmounts after `duration` ms.
 */
export function useMountTransition(isOpen: boolean, duration = 150): { mounted: boolean; active: boolean } {
    const [mounted, setMounted] = useState(isOpen);
    const [active, setActive] = useState(false);

    useLayoutEffect(() => {
        let animFrame: number;
        let timer: ReturnType<typeof setTimeout>;

        if (isOpen) {
            setMounted(true);
            animFrame = requestAnimationFrame(() => {
                setActive(true);
            });
        } else {
            setActive(false);
            timer = setTimeout(() => {
                setMounted(false);
            }, duration);
        }

        return () => {
            cancelAnimationFrame(animFrame);
            clearTimeout(timer);
        };
    }, [isOpen, duration]);

    return { mounted, active };
}

export default useMountTransition;
