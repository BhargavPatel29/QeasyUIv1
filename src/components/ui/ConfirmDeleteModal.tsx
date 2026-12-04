import React from "react";
import { Trash2, AlertTriangle } from "lucide-react";
import Modal from "./Modal";
import Button from "./Button";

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

const ConfirmDeleteModal: React.FC<ConfirmDeleteModalProps> = ({
    isOpen,
    onClose,
    onConfirm,
    title = "Delete Record",
    prompt,
    itemName,
    message,
    loading = false,
    deleteLabel = "Delete",
}) => {
    return (
        <Modal
            isOpen={isOpen}
            onClose={() => !loading && onClose()}
            title={title}
            footer={
                <>
                    <Button variant="secondary" onClick={onClose} disabled={loading}>
                        Cancel
                    </Button>
                    <Button variant="danger" icon={Trash2} onClick={onConfirm} loading={loading}>
                        {deleteLabel}
                    </Button>
                </>
            }
        >
            <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-danger-soft flex items-center justify-center shrink-0">
                    <AlertTriangle className="text-danger" size={20} />
                </div>
                <div className="space-y-2">
                    {message ? (
                        message
                    ) : (
                        <>
                            <p className="font-semibold text-ink">
                                {prompt || (itemName ? `Are you sure you want to permanently delete "${itemName}"?` : `Permanently delete this record?`)}
                            </p>
                            <p className="text-ink-muted text-[length:var(--font-size-base)]">
                                {itemName ? (
                                    <>
                                        Removing <span className="font-bold text-ink">"{itemName}"</span> will erase all associated records from the master. This action cannot be reversed.
                                    </>
                                ) : (
                                    <>
                                        Removing this record will erase all associated data. This action cannot be reversed.
                                    </>
                                )}
                            </p>
                        </>
                    )}
                </div>
            </div>
        </Modal>
    );
};

export default ConfirmDeleteModal;
