import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

/**
 * from    - mounted in the start state (nothing transitions yet)
 * open    - enter transition runs / fully open
 * closing - exit transition runs, then the overlay unmounts
 */
export type OverlayPhase = "from" | "open" | "closing";

/**
 * Mount / animate / unmount lifecycle for Modal and BottomSheet.
 *
 * Open and close can use different timing: a CSS transition runs with the timing of the state it moves TO,
 * so the "open" and "closing" class sets each carry their own duration and easing.
 *
 * - requestClose(): plays the exit, then calls onClose - when the parent then sets isOpen=false the overlay
 *   unmounts at once instead of waiting a second exit duration.
 * - Parent sets isOpen=false directly (Cancel button, Back button): plays the exit, then unmounts.
 *
 * `exitMs` must match the exit `duration-*` classes.
 */
export function useOverlayTransition(isOpen: boolean, onClose: () => void, exitMs: number) {
    const [shouldRender, setShouldRender] = useState(isOpen);
    const [phase, setPhase] = useState<OverlayPhase>("from");

    const onCloseRef = useRef(onClose);
    const phaseRef = useRef<OverlayPhase>(phase);
    const wasOpenRef = useRef(false);
    const closedInternallyRef = useRef(false);
    const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

    useEffect(() => {
        onCloseRef.current = onClose;
    }, [onClose]);

    const updatePhase = (next: OverlayPhase) => {
        phaseRef.current = next;
        setPhase(next);
    };

    const clearTimer = () => {
        clearTimeout(timerRef.current);
        timerRef.current = undefined;
    };

    useLayoutEffect(() => {
        if (isOpen) {
            wasOpenRef.current = true;
            closedInternallyRef.current = false;
            clearTimer(); // re-opened while closing - cancel the pending unmount
            setShouldRender(true);
            updatePhase("from");

            // Double rAF: the start state is painted before the enter transition begins
            let inner = 0;
            const outer = requestAnimationFrame(() => {
                inner = requestAnimationFrame(() => updatePhase("open"));
            });
            return () => {
                cancelAnimationFrame(outer);
                cancelAnimationFrame(inner);
            };
        }

        if (!wasOpenRef.current) return; // initial render while closed
        wasOpenRef.current = false;
        clearTimer();

        if (closedInternallyRef.current) {
            // requestClose already played the exit
            closedInternallyRef.current = false;
            setShouldRender(false);
            return;
        }

        updatePhase("closing");
        timerRef.current = setTimeout(() => setShouldRender(false), exitMs);
    }, [isOpen, exitMs]);

    useEffect(() => clearTimer, []);

    const requestClose = useCallback(() => {
        if (phaseRef.current === "closing") return;
        updatePhase("closing");
        clearTimer();
        timerRef.current = setTimeout(() => {
            closedInternallyRef.current = true;
            onCloseRef.current();
        }, exitMs);
    }, [exitMs]);

    return { shouldRender, phase, requestClose };
}
