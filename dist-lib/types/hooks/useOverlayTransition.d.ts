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
export declare function useOverlayTransition(isOpen: boolean, onClose: () => void, exitMs: number): {
    shouldRender: boolean;
    phase: OverlayPhase;
    requestClose: () => void;
};
