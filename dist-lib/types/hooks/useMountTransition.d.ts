/**
 * Keeps a popup mounted while its close transition runs.
 * - mounted → render the popup
 * - active  → apply the "open" classes (opacity-100 scale-100 ...)
 * On open the popup mounts first and turns active on the next frame, so the open transition plays;
 * on close it turns inactive and unmounts after `duration` ms.
 */
export declare function useMountTransition(isOpen: boolean, duration?: number): {
    mounted: boolean;
    active: boolean;
};
export default useMountTransition;
