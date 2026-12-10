import React from "react";
interface CameraModalProps {
    isOpen: boolean;
    onClose: () => void;
    onCapture: (file: File) => void;
    title?: string;
    cropOptions?: boolean;
    defaultAspectRatio?: number;
    autoCropWithMask?: boolean;
    lockAspectRatio?: boolean;
}
declare const CameraModal: React.FC<CameraModalProps>;
export default CameraModal;
