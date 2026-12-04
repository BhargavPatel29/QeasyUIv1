import React, { useRef, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { RefreshCw, X, AlertTriangle, Loader2, RotateCw, ZoomIn, ZoomOut } from "lucide-react";
import Button from "./Button";
import { useMountTransition } from "@/hooks/useMountTransition";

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

const calculateResize = (
    type: "nw" | "ne" | "sw" | "se" | "move",
    dx: number,
    dy: number,
    start: { x: number; y: number; cropX: number; cropY: number; cropW: number; cropH: number },
    ratio: number,
    container: { width: number; height: number }
) => {
    let x = start.cropX;
    let y = start.cropY;
    let w = start.cropW;
    let h = start.cropH;

    const minSize = 50;

    if (type === "move") {
        x = Math.max(0, Math.min(start.cropX + dx, container.width - w));
        y = Math.max(0, Math.min(start.cropY + dy, container.height - h));
        return { x, y, w, h };
    }

    if (type === "se") {
        w = Math.max(minSize, start.cropW + dx);
        h = w / ratio;

        if (y + h > container.height) {
            h = container.height - y;
            w = h * ratio;
        }
        if (x + w > container.width) {
            w = container.width - x;
            h = w / ratio;
        }
    } else if (type === "sw") {
        w = Math.max(minSize, start.cropW - dx);
        h = w / ratio;

        let newX = start.cropX + (start.cropW - w);
        if (newX < 0) {
            newX = 0;
            w = start.cropX + start.cropW;
            h = w / ratio;
        }
        if (y + h > container.height) {
            h = container.height - y;
            w = h * ratio;
            newX = start.cropX + start.cropW - w;
        }
        x = newX;
    } else if (type === "ne") {
        w = Math.max(minSize, start.cropW + dx);
        h = w / ratio;

        let newY = start.cropY + (start.cropH - h);
        if (newY < 0) {
            newY = 0;
            h = start.cropY + start.cropH;
            w = h * ratio;
        }
        if (x + w > container.width) {
            w = container.width - x;
            h = w / ratio;
            newY = start.cropY + start.cropH - h;
        }
        y = newY;
    } else if (type === "nw") {
        w = Math.max(minSize, start.cropW - dx);
        h = w / ratio;

        let newX = start.cropX + (start.cropW - w);
        let newY = start.cropY + (start.cropH - h);

        if (newX < 0) {
            newX = 0;
            w = start.cropX + start.cropW;
            h = w / ratio;
            newY = start.cropY + start.cropH - h;
        }
        if (newY < 0) {
            newY = 0;
            h = start.cropY + start.cropH;
            w = h * ratio;
            newX = start.cropX + start.cropW - w;
        }
        x = newX;
        y = newY;
    }

    return { x, y, w, h };
};

const CameraModal: React.FC<CameraModalProps> = ({ 
    isOpen, 
    onClose, 
    onCapture, 
    title = "Capture Photo",
    cropOptions = false,
    defaultAspectRatio = 1,
    autoCropWithMask = false,
    lockAspectRatio = false
}) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imageRef = useRef<HTMLImageElement>(null);
    const workspaceRef = useRef<HTMLDivElement>(null);

    // Overlay fade only — the camera itself still starts / stops on isOpen
    const { mounted, active } = useMountTransition(isOpen);

    const [stream, setStream] = useState<MediaStream | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [facingMode, setFacingMode] = useState<"user" | "environment">("environment");
    const [loading, setLoading] = useState(false);

    // Zoom states
    const [zoom, setZoom] = useState<number>(1);
    const [maxZoom, setMaxZoom] = useState<number>(3);
    const [hasNativeZoom, setHasNativeZoom] = useState<boolean>(false);
    const [isPinching, setIsPinching] = useState<boolean>(false);
    const touchDistRef = useRef<number>(0);
    const touchZoomStartRef = useRef<number>(1);

    // Crop specific states
    const [tempImageSrc, setTempImageSrc] = useState<string | null>(null);
    const [isCropping, setIsCropping] = useState(false);
    const [workspaceSize, setWorkspaceSize] = useState({ width: 0, height: 0 });
    const [naturalSize, setNaturalSize] = useState({ width: 0, height: 0 });
    const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });
    const [crop, setCrop] = useState({ x: 0, y: 0, w: 0, h: 0 });
    const [aspectRatio, setAspectRatio] = useState<number>(defaultAspectRatio);
    const [isDragging, setIsDragging] = useState(false);
    const [dragType, setDragType] = useState<"move" | "nw" | "ne" | "sw" | "se" | null>(null);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0, cropX: 0, cropY: 0, cropW: 0, cropH: 0 });

    const [viewportSize, setViewportSize] = useState({ width: window.innerWidth, height: window.innerHeight });

    useEffect(() => {
        const handleResize = () => {
            setViewportSize({ width: window.innerWidth, height: window.innerHeight });
        };
        window.addEventListener("resize", handleResize);
        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    const getMaskSize = (W: number, H: number, ratio: number) => {
        const size = Math.min(W, H) * 0.96;
        let w = size;
        let h = w / ratio;

        if (w > W - 16) {
            w = W - 16;
            h = w / ratio;
        }
        if (h > H - 180) { // Leave space for top and bottom controls
            h = H - 180;
            w = h * ratio;
        }
        return { w: Math.round(w), h: Math.round(h) };
    };

    // Track workspace dimensions
    useEffect(() => {
        if (!isCropping || !workspaceRef.current) return;

        const updateSize = () => {
            if (workspaceRef.current) {
                setWorkspaceSize({
                    width: workspaceRef.current.clientWidth,
                    height: workspaceRef.current.clientHeight
                });
            }
        };

        updateSize();

        const observer = new ResizeObserver(() => {
            updateSize();
        });
        observer.observe(workspaceRef.current);

        return () => {
            observer.disconnect();
        };
    }, [isCropping]);

    // Recalculate container and centered crop box size
    useEffect(() => {
        if (!naturalSize.width || !workspaceSize.width) return;

        // Ensure safety padding (e.g. 16px total) so crop handles are always visible
        const maxW = workspaceSize.width - 16;
        const maxH = workspaceSize.height - 16;

        if (maxW <= 0 || maxH <= 0) return;

        const imageRatio = naturalSize.width / naturalSize.height;
        const workspaceRatio = maxW / maxH;

        let renderWidth = maxW;
        let renderHeight = maxH;

        if (imageRatio > workspaceRatio) {
            renderWidth = maxW;
            renderHeight = maxW / imageRatio;
        } else {
            renderHeight = maxH;
            renderWidth = maxH * imageRatio;
        }

        const newContainerSize = { width: Math.round(renderWidth), height: Math.round(renderHeight) };
        setContainerSize(newContainerSize);

        // Center the crop box inside containerSize, starting at 96% size
        const size = Math.min(newContainerSize.width, newContainerSize.height) * 0.96;
        let w = size;
        let h = w / aspectRatio;

        if (w > newContainerSize.width) {
            w = newContainerSize.width;
            h = w / aspectRatio;
        }
        if (h > newContainerSize.height) {
            h = newContainerSize.height;
            w = h * aspectRatio;
        }

        setCrop({
            x: Math.round((newContainerSize.width - w) / 2),
            y: Math.round((newContainerSize.height - h) / 2),
            w: Math.round(w),
            h: Math.round(h)
        });
    }, [naturalSize, workspaceSize, aspectRatio]);

    useEffect(() => {
        if (isOpen) {
            if (!isCropping) {
                startCamera();
            }
        } else {
            stopCamera();
            // Reset states
            setIsCropping(false);
            setTempImageSrc(null);
            setAspectRatio(defaultAspectRatio);
        }
        return () => {
            stopCamera();
        };
    }, [isOpen, facingMode, isCropping, defaultAspectRatio]);

    const startCamera = async () => {
        setLoading(true);
        setError(null);
        setZoom(1);

        // Stop any existing tracks
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
        }

        try {
            const constraints = {
                video: {
                    facingMode: facingMode,
                    width: { ideal: 1920 },
                    height: { ideal: 1080 }
                },
                audio: false
            };
            const mediaStream = await navigator.mediaDevices.getUserMedia(constraints);
            setStream(mediaStream);

            const videoTrack = mediaStream.getVideoTracks()[0];
            if (videoTrack) {
                const capabilities = (videoTrack.getCapabilities ? videoTrack.getCapabilities() : {}) as any;
                if (capabilities.zoom) {
                    setHasNativeZoom(true);
                    setMaxZoom(Math.min(capabilities.zoom.max || 5, 5));
                } else {
                    setHasNativeZoom(false);
                    setMaxZoom(3);
                }
            }

            if (videoRef.current) {
                videoRef.current.srcObject = mediaStream;
            }
        } catch (err: any) {
            console.error("Camera access error:", err);
            setError(
                "Could not access camera. Please verify camera permissions or select another camera device."
            );
        } finally {
            setLoading(false);
        }
    };

    const applyZoom = async (newZoom: number) => {
        const clamped = Math.max(1, Math.min(newZoom, maxZoom));
        setZoom(clamped);

        if (stream) {
            const track = stream.getVideoTracks()[0];
            if (track) {
                const capabilities = (track.getCapabilities ? track.getCapabilities() : {}) as any;
                if (capabilities.zoom && track.applyConstraints) {
                    try {
                        await track.applyConstraints({
                            advanced: [{ zoom: clamped } as any]
                        });
                    } catch (err) {
                        console.log("Hardware zoom constraint failed, fallback to digital zoom:", err);
                    }
                }
            }
        }
    };

    // Pinch-to-Zoom Gesture Handlers
    const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
        if (e.touches.length === 2) {
            const t1 = e.touches[0];
            const t2 = e.touches[1];
            const dist = Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY);
            touchDistRef.current = dist;
            touchZoomStartRef.current = zoom;
            setIsPinching(true);
        }
    };

    const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
        if (e.touches.length === 2 && touchDistRef.current > 0) {
            const t1 = e.touches[0];
            const t2 = e.touches[1];
            const dist = Math.hypot(t1.clientX - t2.clientX, t1.clientY - t2.clientY);
            const scaleFactor = dist / touchDistRef.current;
            const targetZoom = Math.round(touchZoomStartRef.current * scaleFactor * 10) / 10;
            applyZoom(targetZoom);
        }
    };

    const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
        if (e.touches.length < 2) {
            touchDistRef.current = 0;
            setIsPinching(false);
        }
    };

    const stopCamera = () => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            setStream(null);
        }
    };

    const handleClose = () => {
        stopCamera();
        onClose();
    };

    const capturePhoto = () => {
        if (!videoRef.current) return;
        const video = videoRef.current;
        const canvas = canvasRef.current || document.createElement("canvas");
        
        // Natural resolution of the camera stream
        const vw = video.videoWidth || 640;
        const vh = video.videoHeight || 480;

        const effectiveZoom = !hasNativeZoom ? zoom : 1;

        if (autoCropWithMask && !cropOptions) {
            // Screen (modal) viewport dimensions
            const W = window.innerWidth;
            const H = window.innerHeight;

            // Mask dimensions on screen
            const maskSize = getMaskSize(W, H, aspectRatio);
            const maskX = (W - maskSize.w) / 2;
            const maskY = (H - maskSize.h) / 2;

            // Video is rendered as object-cover. Calculate scaling and offset:
            const scale = Math.max(W / vw, H / vh) * effectiveZoom;
            const renderedWidth = vw * scale;
            const renderedHeight = vh * scale;

            const offsetX = (W - renderedWidth) / 2;
            const offsetY = (H - renderedHeight) / 2;

            // Crop coordinates on the video's natural resolution
            const cropX = (maskX - offsetX) / scale;
            const cropY = (maskY - offsetY) / scale;
            const cropW = maskSize.w / scale;
            const cropH = maskSize.h / scale;

            // Set canvas size to the cropped dimensions
            canvas.width = cropW;
            canvas.height = cropH;

            const ctx = canvas.getContext("2d");
            if (ctx) {
                // Draw only the cropped section of the video feed
                ctx.drawImage(
                    video,
                    cropX,
                    cropY,
                    cropW,
                    cropH,
                    0,
                    0,
                    cropW,
                    cropH
                );

                canvas.toBlob((blob) => {
                    if (blob) {
                        const file = new File([blob], `captured_photo_${Date.now()}.jpg`, { type: "image/jpeg" });
                        onCapture(file);
                        handleClose();
                    }
                }, "image/jpeg", 0.9);
            }
            return;
        }

        // Default behavior (no auto-crop)
        const cropW = vw / effectiveZoom;
        const cropH = vh / effectiveZoom;
        const cropX = (vw - cropW) / 2;
        const cropY = (vh - cropH) / 2;

        canvas.width = cropW;
        canvas.height = cropH;
        
        const ctx = canvas.getContext("2d");
        if (ctx) {
            ctx.drawImage(video, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);
            const dataUrl = canvas.toDataURL("image/jpeg", 0.9);
            
            if (cropOptions) {
                stopCamera();
                setTempImageSrc(dataUrl);
                setIsCropping(true);
            } else {
                canvas.toBlob((blob) => {
                    if (blob) {
                        const file = new File([blob], `captured_photo_${Date.now()}.jpg`, { type: "image/jpeg" });
                        onCapture(file);
                        handleClose();
                    }
                }, "image/jpeg", 0.9);
            }
        }
    };

    const toggleFacingMode = () => {
        setFacingMode(prev => prev === "user" ? "environment" : "user");
    };

    // Crop UI Event Handlers
    const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
        const img = e.currentTarget;
        setNaturalSize({ width: img.naturalWidth, height: img.naturalHeight });
    };

    const handleAspectRatioChange = (ratio: number) => {
        setAspectRatio(ratio);
    };

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>, mode: "move" | "nw" | "ne" | "sw" | "se") => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
        setDragType(mode);
        setDragStart({
            x: e.clientX,
            y: e.clientY,
            cropX: crop.x,
            cropY: crop.y,
            cropW: crop.w,
            cropH: crop.h
        });
        e.currentTarget.setPointerCapture(e.pointerId);
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (!isDragging || !dragType) return;
        e.preventDefault();
        const dx = e.clientX - dragStart.x;
        const dy = e.clientY - dragStart.y;

        const result = calculateResize(
            dragType,
            dx,
            dy,
            dragStart,
            aspectRatio,
            containerSize
        );

        setCrop(result);
    };

    const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
        if (isDragging) {
            setIsDragging(false);
            setDragType(null);
            e.currentTarget.releasePointerCapture(e.pointerId);
        }
    };

    const handleRecapture = () => {
        setIsCropping(false);
        setTempImageSrc(null);
    };

    const handleRotateImage = () => {
        if (!tempImageSrc) return;
        const img = new Image();
        img.src = tempImageSrc;
        img.onload = () => {
            const canvas = document.createElement("canvas");
            const ctx = canvas.getContext("2d");
            if (!ctx) return;
            
            canvas.width = img.naturalHeight;
            canvas.height = img.naturalWidth;
            
            ctx.translate(canvas.width / 2, canvas.height / 2);
            ctx.rotate((90 * Math.PI) / 180);
            ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
            
            const rotatedDataUrl = canvas.toDataURL("image/jpeg", 0.9);
            setTempImageSrc(rotatedDataUrl);
        };
    };

    const handleSaveCrop = () => {
        if (!naturalSize.width || !containerSize.width || !tempImageSrc) return;
        
        const image = new Image();
        image.src = tempImageSrc;
        image.onload = () => {
            const canvas = document.createElement("canvas");
            const ctx = canvas.getContext("2d");
            if (!ctx) return;
            
            const scaleX = naturalSize.width / containerSize.width;
            const scaleY = naturalSize.height / containerSize.height;
            
            const cropX = crop.x * scaleX;
            const cropY = crop.y * scaleY;
            const cropW = crop.w * scaleX;
            const cropH = crop.h * scaleY;
            
            canvas.width = cropW;
            canvas.height = cropH;
            
            ctx.drawImage(
                image,
                cropX,
                cropY,
                cropW,
                cropH,
                0,
                0,
                cropW,
                cropH
            );
            
            canvas.toBlob((blob) => {
                if (blob) {
                    const file = new File([blob], `captured_photo_${Date.now()}.jpg`, { type: "image/jpeg" });
                    onCapture(file);
                    handleClose();
                }
            }, "image/jpeg", 0.9);
        };
    };

    if (!mounted) return null;

    return createPortal(
        <div className={`fixed inset-0 bg-black z-[9999] flex flex-col justify-between select-none overflow-hidden font-sans transition-opacity duration-150 ease-out ${active ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
            {!isCropping ? (
                <>
                    {/* Live Camera Mode */}
                    <div
                        className="absolute inset-0 z-0 overflow-hidden touch-none"
                        onTouchStart={handleTouchStart}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                    >
                        <video
                            ref={videoRef}
                            autoPlay
                            playsInline
                            muted
                            style={{
                                transform: !hasNativeZoom && zoom > 1 ? `scale(${zoom})` : 'none',
                                transformOrigin: 'center center',
                                transition: isPinching ? 'none' : 'transform 0.15s ease-out',
                            }}
                            className="w-full h-full object-cover"
                        />
                        <canvas ref={canvasRef} className="hidden" />
                    </div>

                    {/* Live Crop Mask Overlay */}
                    {autoCropWithMask && (
                        <div className="absolute inset-0 z-[5] pointer-events-none flex items-center justify-center">
                            <div
                                className="border border-white/80 relative select-none"
                                style={{
                                    width: `${getMaskSize(viewportSize.width, viewportSize.height, aspectRatio).w}px`,
                                    height: `${getMaskSize(viewportSize.width, viewportSize.height, aspectRatio).h}px`,
                                    boxShadow: "0 0 0 9999px rgba(0, 0, 0, 0.6)",
                                }}
                            >
                                {/* Corner guidelines */}
                                <div className="absolute -top-[2px] -left-[2px] w-4 h-4 border-t-[3px] border-l-[3px] border-primary" />
                                <div className="absolute -top-[2px] -right-[2px] w-4 h-4 border-t-[3px] border-r-[3px] border-primary" />
                                <div className="absolute -bottom-[2px] -left-[2px] w-4 h-4 border-b-[3px] border-l-[3px] border-primary" />
                                <div className="absolute -bottom-[2px] -right-[2px] w-4 h-4 border-b-[3px] border-r-[3px] border-primary" />
                            </div>
                        </div>
                    )}

                    {/* Top Bar Overlay */}
                    <div className="relative z-10 w-full px-6 py-4 bg-gradient-to-b from-black/80 via-black/40 to-transparent flex items-center justify-between text-white">
                        <h2 className="text-[length:var(--font-size-xl)] font-semibold tracking-wide drop-shadow-md">{title}</h2>
                        <button
                            type="button"
                            onClick={handleClose}
                            className="p-2 bg-black/20 hover:bg-white/10 active:bg-white/20 rounded-full transition-colors"
                            title="Close"
                        >
                            <X size={22} />
                        </button>
                    </div>

                    {/* Loading & Error Overlays */}
                    {(loading || error) && (
                        <div className="absolute inset-0 z-[6] flex flex-col items-center justify-center bg-black/60 p-6 text-center text-white">
                            {loading && (
                                <div className="flex flex-col items-center space-y-3">
                                    <Loader2 className="w-10 h-10 animate-spin text-primary" />
                                    <span className="text-[length:var(--font-size-md)] font-medium tracking-wide drop-shadow-sm">
                                        Initializing camera...
                                    </span>
                                </div>
                            )}
                            {error && (
                                <div className="flex flex-col items-center max-w-sm space-y-4 bg-black/80 p-6 rounded border border-white/10 shadow-2xl">
                                    <AlertTriangle className="w-10 h-10 text-danger" />
                                    <p className="text-[length:var(--font-size-md)] font-medium leading-relaxed">{error}</p>
                                    <button
                                        type="button"
                                        onClick={startCamera}
                                        className="px-4 py-2 bg-primary hover:bg-primary-hover active:bg-primary-active rounded text-[length:var(--font-size-base)] font-semibold transition-colors shadow-lg"
                                    >
                                        Retry Camera
                                    </button>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Bottom Controls Bar */}
                    <div className="relative z-10 w-full bg-gradient-to-t from-black/95 via-black/80 to-transparent flex flex-col items-center gap-4 px-6 py-6 pb-8 mt-auto">
                        {/* Zoom Controls */}
                        <div className="flex items-center gap-1.5 bg-black/50 backdrop-blur-md px-3 py-1 rounded border border-white/10 shadow-lg">
                            <button
                                type="button"
                                onClick={() => applyZoom(Math.max(1, Math.round((zoom - 0.5) * 10) / 10))}
                                disabled={loading || !!error || zoom <= 1}
                                className="p-1 text-white/80 hover:text-white disabled:opacity-30 transition-all"
                                title="Zoom Out"
                            >
                                <ZoomOut size={16} />
                            </button>

                            {[1, 2, 3].filter(zVal => zVal <= maxZoom).map((zVal) => (
                                <button
                                    key={zVal}
                                    type="button"
                                    onClick={() => applyZoom(zVal)}
                                    disabled={loading || !!error}
                                    className={`w-7 h-7 rounded text-[length:var(--font-size-xs)] font-bold transition-all ${
                                        Math.abs(zoom - zVal) < 0.2
                                            ? "bg-white text-black shadow-sm"
                                            : "bg-transparent text-white/80 hover:text-white hover:bg-white/10"
                                    }`}
                                >
                                    {zVal}x
                                </button>
                            ))}

                            <button
                                type="button"
                                onClick={() => applyZoom(Math.min(maxZoom, Math.round((zoom + 0.5) * 10) / 10))}
                                disabled={loading || !!error || zoom >= maxZoom}
                                className="p-1 text-white/80 hover:text-white disabled:opacity-30 transition-all"
                                title="Zoom In"
                            >
                                <ZoomIn size={16} />
                            </button>
                        </div>
                        {/* Aspect Ratio Presets Selector */}
                        {autoCropWithMask && !lockAspectRatio && (
                            <div className="flex items-center gap-3 overflow-x-auto max-w-full py-1">
                                <button
                                    type="button"
                                    onClick={() => handleAspectRatioChange(1)}
                                    className={`px-3 py-1.5 rounded text-[length:var(--font-size-xs)] font-semibold transition-all border ${
                                        aspectRatio === 1
                                            ? "bg-white text-black border-white"
                                            : "bg-white/10 hover:bg-white/20 text-white border-white/10"
                                    }`}
                                >
                                    1:1 (Square)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleAspectRatioChange(3/4)}
                                    className={`px-3 py-1.5 rounded text-[length:var(--font-size-xs)] font-semibold transition-all border ${
                                        aspectRatio === 3/4
                                            ? "bg-white text-black border-white"
                                            : "bg-white/10 hover:bg-white/20 text-white border-white/10"
                                    }`}
                                >
                                    3:4 (Portrait)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleAspectRatioChange(4/3)}
                                    className={`px-3 py-1.5 rounded text-[length:var(--font-size-xs)] font-semibold transition-all border ${
                                        aspectRatio === 4/3
                                            ? "bg-white text-black border-white"
                                            : "bg-white/10 hover:bg-white/20 text-white border-white/10"
                                    }`}
                                >
                                    4:3 (Landscape)
                                </button>
                            </div>
                        )}

                        <div className="w-full flex items-center justify-around">
                            {/* Switch Camera Button */}
                            <button
                                type="button"
                                onClick={toggleFacingMode}
                                disabled={loading || !!error}
                                className="p-3.5 bg-white/10 hover:bg-white/20 active:bg-white/30 text-white rounded-full transition-all disabled:opacity-30 disabled:pointer-events-none shadow-md backdrop-blur-sm"
                                title="Switch Camera"
                            >
                                <RefreshCw className="w-6 h-6" />
                            </button>

                            {/* Rotate Mask Button */}
                            {autoCropWithMask && (
                                <button
                                    type="button"
                                    onClick={() => setAspectRatio(prev => 1 / prev)}
                                    disabled={loading || !!error}
                                    className="p-3.5 bg-white/10 hover:bg-white/20 active:bg-white/30 text-white rounded-full transition-all disabled:opacity-30 disabled:pointer-events-none shadow-md backdrop-blur-sm"
                                    title="Rotate Mask"
                                >
                                    <RotateCw className="w-6 h-6" />
                                </button>
                            )}

                            {/* Capture Button */}
                            <button
                                type="button"
                                onClick={capturePhoto}
                                disabled={loading || !!error}
                                className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center border-4 border-white transition-all disabled:opacity-30 disabled:pointer-events-none shadow-xl backdrop-blur-sm"
                                title="Capture Photo"
                            >
                                <div className="w-14 h-14 bg-white rounded-full" />
                            </button>

                            {/* Cancel Button */}
                            <button
                                type="button"
                                onClick={handleClose}
                                className="p-3.5 bg-white/10 hover:bg-white/20 active:bg-white/30 text-white rounded-full transition-all shadow-md backdrop-blur-sm"
                                title="Cancel"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                    </div>
                </>
            ) : (
                <>
                    {/* Cropping Mode Screen */}
                    <div className="relative z-10 w-full px-6 py-4 bg-gradient-to-b from-black/80 via-black/40 to-transparent flex items-center justify-between text-white shrink-0">
                        <h2 className="text-[length:var(--font-size-xl)] font-semibold tracking-wide drop-shadow-md">Crop Photo</h2>
                        <button
                            type="button"
                            onClick={handleClose}
                            className="p-2 bg-black/20 hover:bg-white/10 active:bg-white/20 rounded-full transition-colors"
                            title="Close"
                        >
                            <X size={22} />
                        </button>
                    </div>

                    {/* Image Cropper Workspace */}
                    <div ref={workspaceRef} className="flex-1 w-full flex items-center justify-center p-4 min-h-0 bg-black">
                        <div className="relative overflow-hidden select-none max-h-full max-w-full flex items-center justify-center">
                            <div className="relative overflow-hidden" style={{ width: containerSize.width || "auto", height: containerSize.height || "auto" }}>
                                <img
                                    ref={imageRef}
                                    src={tempImageSrc || ""}
                                    alt="Captured preview"
                                    onLoad={handleImageLoad}
                                    className="max-h-full max-w-full object-contain pointer-events-none block"
                                />
                                
                                {/* Draggable Crop Bounding Box */}
                                {containerSize.width > 0 && (
                                    <div
                                        onPointerDown={(e) => handlePointerDown(e, "move")}
                                        onPointerMove={handlePointerMove}
                                        onPointerUp={handlePointerUp}
                                        className="absolute cursor-move border-2 border-white select-none touch-none z-10"
                                        style={{
                                            left: `${crop.x}px`,
                                            top: `${crop.y}px`,
                                            width: `${crop.w}px`,
                                            height: `${crop.h}px`,
                                            boxShadow: "0 0 0 9999px rgba(0, 0, 0, 0.65)",
                                        }}
                                    >
                                        {/* Crop Box Corner Guidelines */}
                                        <div className="absolute -top-1 -left-1 w-4 h-4 border-t-4 border-l-4 border-primary" />
                                        <div className="absolute -top-1 -right-1 w-4 h-4 border-t-4 border-r-4 border-primary" />
                                        <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-4 border-l-4 border-primary" />
                                        <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-4 border-r-4 border-primary" />

                                        {/* Resize Corner Handles */}
                                        <div
                                            onPointerDown={(e) => handlePointerDown(e, "nw")}
                                            onPointerMove={handlePointerMove}
                                            onPointerUp={handlePointerUp}
                                            className="absolute -top-3.5 -left-3.5 w-7 h-7 flex items-center justify-center cursor-nwse-resize z-20"
                                        >
                                            <div className="w-3 h-3 bg-white border border-primary rounded-full shadow-md" />
                                        </div>
                                        <div
                                            onPointerDown={(e) => handlePointerDown(e, "ne")}
                                            onPointerMove={handlePointerMove}
                                            onPointerUp={handlePointerUp}
                                            className="absolute -top-3.5 -right-3.5 w-7 h-7 flex items-center justify-center cursor-nesw-resize z-20"
                                        >
                                            <div className="w-3 h-3 bg-white border border-primary rounded-full shadow-md" />
                                        </div>
                                        <div
                                            onPointerDown={(e) => handlePointerDown(e, "sw")}
                                            onPointerMove={handlePointerMove}
                                            onPointerUp={handlePointerUp}
                                            className="absolute -bottom-3.5 -left-3.5 w-7 h-7 flex items-center justify-center cursor-nesw-resize z-20"
                                        >
                                            <div className="w-3 h-3 bg-white border border-primary rounded-full shadow-md" />
                                        </div>
                                        <div
                                            onPointerDown={(e) => handlePointerDown(e, "se")}
                                            onPointerMove={handlePointerMove}
                                            onPointerUp={handlePointerUp}
                                            className="absolute -bottom-3.5 -right-3.5 w-7 h-7 flex items-center justify-center cursor-nwse-resize z-20"
                                        >
                                            <div className="w-3 h-3 bg-white border border-primary rounded-full shadow-md" />
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Crop Controls & Action Bar */}
                    <div className="relative z-10 w-full bg-gradient-to-t from-black/95 via-black/80 to-transparent flex flex-col items-center gap-6 px-6 py-6 text-white shrink-0 pb-8">
                        {/* Aspect Ratio Presets Selector */}
                        {!lockAspectRatio && (
                            <div className="flex items-center gap-3 overflow-x-auto max-w-full py-1">
                                <button
                                    type="button"
                                    onClick={() => handleAspectRatioChange(1)}
                                    className={`px-3 py-1 rounded text-[length:var(--font-size-xs)] font-semibold transition-all border ${
                                        aspectRatio === 1
                                            ? "bg-white text-black border-white"
                                            : "bg-white/10 hover:bg-white/20 text-white border-white/10"
                                    }`}
                                >
                                    1:1 (Square)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleAspectRatioChange(3/4)}
                                    className={`px-3 py-1 rounded text-[length:var(--font-size-xs)] font-semibold transition-all border ${
                                        aspectRatio === 3/4
                                            ? "bg-white text-black border-white"
                                            : "bg-white/10 hover:bg-white/20 text-white border-white/10"
                                    }`}
                                >
                                    3:4 (Portrait)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleAspectRatioChange(4/3)}
                                    className={`px-3 py-1 rounded text-[length:var(--font-size-xs)] font-semibold transition-all border ${
                                        aspectRatio === 4/3
                                            ? "bg-white text-black border-white"
                                            : "bg-white/10 hover:bg-white/20 text-white border-white/10"
                                    }`}
                                >
                                    4:3 (Landscape)
                                </button>
                            </div>
                        )}

                        {/* Action buttons */}
                        <div className="w-full max-w-sm flex items-center justify-between gap-4 pt-1">
                            <Button
                                type="button"
                                variant="secondary"
                                onClick={handleRecapture}
                                className="flex-1 !h-[30px] !rounded !bg-white/10 hover:!bg-white/20 active:!bg-white/30 !text-white !border-white/10"
                            >
                                Recapture
                            </Button>
                            <button
                                type="button"
                                onClick={handleRotateImage}
                                className="px-3 h-[30px] bg-white/10 hover:bg-white/20 active:bg-white/30 text-white rounded transition-colors border border-white/10 flex items-center justify-center gap-1.5 text-[length:var(--font-size-base)] font-semibold flex-1"
                                title="Rotate"
                            >
                                <RotateCw size={14} />
                                <span>Rotate</span>
                            </button>
                            <Button
                                type="button"
                                variant="primary"
                                onClick={handleSaveCrop}
                                className="flex-1 !h-[30px] !rounded shadow-lg shadow-primary/20"
                            >
                                Save Crop
                            </Button>
                        </div>
                    </div>
                </>
            )}
        </div>,
        document.body
    );
};

export default CameraModal;
