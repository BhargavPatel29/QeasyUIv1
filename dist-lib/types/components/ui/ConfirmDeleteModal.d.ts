import React from "react";
interface ConfirmDeleteModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title?: string;
    prompt?: string;
    itemName?: string;
    message?: React.ReactNode;
    loading?: boolean;
    deleteLabel?: string;
}
declare const ConfirmDeleteModal: React.FC<ConfirmDeleteModalProps>;
export default ConfirmDeleteModal;
