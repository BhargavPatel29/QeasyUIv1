import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import {
    Camera,
    Eye,
    File as FileIcon,
    FileSpreadsheet,
    FileText,
    Image as ImageIcon,
    Plus,
    Trash2,
    Upload,
    X,
} from "lucide-react";
import { cn } from "@/utils/cn";
import Button from "./Button";
import CameraModal from "./CameraModal";
import Modal from "./Modal";

export type FileUploadVariant = "dropzone" | "compact" | "input" | "button" | "avatar" | "card";
export type FileUploadAppearance = "dashed" | "solid" | "soft";
export type FileUploadSize = "sm" | "md" | "lg";

export interface FileUploadProps {
    label?: string;
    required?: boolean;
    value?: File[];
    onChange?: (files: File[]) => void;
    variant?: FileUploadVariant;
    appearance?: FileUploadAppearance;
    size?: FileUploadSize;
    accept?: string;
    multiple?: boolean;
    maxFiles?: number;
    maxSizeMB?: number;
    title?: string;
    subtitle?: string;
    buttonText?: string;
    placeholder?: string;
    hint?: string;
    error?: string;
    success?: string;
    disabled?: boolean;
    loading?: boolean;
    progress?: number;
    pill?: boolean;
    showPreview?: boolean;
    allowCamera?: boolean;
    cameraTitle?: string;
    className?: string;
}

const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const isImageFile = (file: File): boolean =>
    file.type.startsWith("image/") || /\.(png|jpe?g|gif|webp|svg|bmp|avif)$/i.test(file.name);

const matchesAccept = (file: File, accept?: string): boolean => {
    if (!accept || accept.trim() === "*" || accept.trim() === "*/*") return true;
    const rules = accept.split(",").map((r) => r.trim().toLowerCase()).filter(Boolean);
    const fileType = file.type.toLowerCase();
    const fileName = file.name.toLowerCase();

    return rules.some((rule) => {
        if (rule.startsWith(".")) return fileName.endsWith(rule);
        if (rule.endsWith("/*")) return fileType.startsWith(rule.slice(0, -1));
        return fileType === rule;
    });
};

const getFileIcon = (file: File) => {
    if (isImageFile(file)) return ImageIcon;
    if (/\.csv$|\.xlsx?$|\.ods$/i.test(file.name) || file.type.includes("spreadsheet") || file.type.includes("excel")) {
        return FileSpreadsheet;
    }
    if (/\.pdf$|\.docx?$|\.txt$/i.test(file.name) || file.type.includes("pdf") || file.type.includes("text")) {
        return FileText;
    }
    return FileIcon;
};

export const FileUpload: React.FC<FileUploadProps> = ({
    label,
    required = false,
    value,
    onChange,
    variant = "dropzone",
    appearance = "dashed",
    size = "md",
    accept,
    multiple = false,
    maxFiles,
    maxSizeMB = 5,
    title,
    subtitle,
    buttonText = "Upload File",
    placeholder = "Choose a file...",
    hint,
    error,
    success,
    disabled = false,
    loading = false,
    progress,
    pill = false,
    showPreview = true,
    allowCamera = false,
    cameraTitle = "Take Photo",
    className = "",
}) => {
    const inputId = useId();
    const inputRef = useRef<HTMLInputElement>(null);

    const [internalFiles, setInternalFiles] = useState<File[]>([]);
    const [isDragging, setIsDragging] = useState(false);
    const [localError, setLocalError] = useState<string>("");
    const [cameraOpen, setCameraOpen] = useState(false);
    const [previewFile, setPreviewFile] = useState<{ file: File; url: string } | null>(null);

    const files = value !== undefined ? value : internalFiles;
    const isPhotoMode = useMemo(
        () => variant === "avatar" || variant === "card" || (accept ? accept.includes("image") && !accept.includes("pdf") : false),
        [variant, accept]
    );

    const effectiveTitle = title ?? (isPhotoMode ? "Drop images here or click to upload" : "Drop files here or click to upload");
    const effectiveSubtitle = subtitle ?? (isPhotoMode ? `Max image size: ${maxSizeMB}MB` : `Max file size: ${maxSizeMB}MB`);
    const effectiveAccept = accept ?? (variant === "avatar" || variant === "card" ? "image/*" : undefined);

    // Create & clean up object URLs for image previews without leaking memory
    const previewUrls = useMemo(() => {
        const map = new Map<File, string>();
        files.forEach((f) => {
            if (isImageFile(f)) {
                map.set(f, URL.createObjectURL(f));
            }
        });
        return map;
    }, [files]);

    useEffect(() => {
        return () => {
            previewUrls.forEach((url) => URL.revokeObjectURL(url));
        };
    }, [previewUrls]);

    const commitFiles = (next: File[]) => {
        if (value === undefined) {
            setInternalFiles(next);
        }
        onChange?.(next);
    };

    const handleIncomingFiles = (incomingList: FileList | File[]) => {
        if (disabled || loading) return;
        const incoming = Array.from(incomingList);
        if (incoming.length === 0) return;

        const maxBytes = maxSizeMB * 1024 * 1024;
        const accepted: File[] = [];
        let validationMsg = "";

        for (const file of incoming) {
            if (!matchesAccept(file, effectiveAccept)) {
                validationMsg = `"${file.name}" file type is not allowed.`;
                continue;
            }
            if (maxSizeMB > 0 && file.size > maxBytes) {
                validationMsg = `"${file.name}" exceeds ${maxSizeMB}MB limit.`;
                continue;
            }
            accepted.push(file);
        }

        setLocalError(validationMsg);
        if (accepted.length === 0) return;

        if (!multiple) {
            commitFiles([accepted[0]]);
            return;
        }

        const combined = [...files, ...accepted];
        if (maxFiles && combined.length > maxFiles) {
            setLocalError(`Maximum ${maxFiles} files allowed.`);
            commitFiles(combined.slice(0, maxFiles));
        } else {
            commitFiles(combined);
        }
    };

    const handleRemove = (index: number) => {
        if (disabled || loading) return;
        setLocalError("");
        commitFiles(files.filter((_, i) => i !== index));
    };

    const openPicker = () => {
        if (disabled || loading) return;
        inputRef.current?.click();
    };

    const dragProps = {
        onDragEnter: (e: React.DragEvent) => {
            e.preventDefault();
            e.stopPropagation();
            if (!disabled && !loading) setIsDragging(true);
        },
        onDragOver: (e: React.DragEvent) => {
            e.preventDefault();
            e.stopPropagation();
            if (!disabled && !loading && !isDragging) setIsDragging(true);
        },
        onDragLeave: (e: React.DragEvent) => {
            e.preventDefault();
            e.stopPropagation();
            if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                setIsDragging(false);
            }
        },
        onDrop: (e: React.DragEvent) => {
            e.preventDefault();
            e.stopPropagation();
            setIsDragging(false);
            if (!disabled && !loading && e.dataTransfer.files?.length) {
                handleIncomingFiles(e.dataTransfer.files);
            }
        },
    };

    const displayError = error || localError;

    const boxSurfaceClass = cn(
        "border transition-all duration-150",
        appearance === "dashed" && "border-dashed",
        appearance === "soft" ? "bg-surface-subtle" : "bg-white",
        disabled
            ? "bg-surface-muted border-line-input opacity-60 cursor-not-allowed"
            : displayError
              ? "border-danger bg-danger-soft/25"
              : success
                ? "border-success"
                : isDragging
                  ? "border-primary bg-primary-soft/50 ring-2 ring-primary/15"
                  : "border-line-input hover:border-primary/70 hover:bg-surface-subtle/60 cursor-pointer"
    );

    const dropzoneSizes = {
        sm: { pad: "px-3 py-4", icon: 20, title: "text-[length:var(--font-size-sm)]", sub: "text-[length:var(--font-size-xs)]" },
        md: { pad: "px-4 py-6", icon: 24, title: "text-[length:var(--font-size-base)]", sub: "text-[length:var(--font-size-sm)]" },
        lg: { pad: "px-6 py-9", icon: 28, title: "text-[length:var(--font-size-md)]", sub: "text-[length:var(--font-size-base)]" },
    }[size];

    const avatarSizes = {
        sm: "w-16 h-16",
        md: "w-24 h-24",
        lg: "w-32 h-32",
    }[size];

    const cardTileSizes = {
        sm: "w-16 h-16",
        md: "w-22 h-22",
        lg: "w-28 h-28",
    }[size];

    const inputHeight = { sm: "h-6 text-[length:var(--font-size-sm)]", md: "h-[30px] text-[length:var(--font-size-base)]", lg: "h-10 text-[length:var(--font-size-md)]" }[size];

    const renderFileList = () => {
        if (!showPreview || files.length === 0 || variant === "avatar" || variant === "card") return null;

        return (
            <div className="mt-2 flex flex-col gap-1.5">
                {files.map((file, idx) => {
                    const url = previewUrls.get(file);
                    const Icon = getFileIcon(file);

                    return (
                        <div
                            key={`${file.name}-${file.size}-${idx}`}
                            className="flex items-center justify-between gap-2.5 rounded border border-line bg-white px-2.5 py-1.5 shadow-xs"
                        >
                            <div className="flex min-w-0 items-center gap-2.5">
                                {url ? (
                                    <button
                                        type="button"
                                        onClick={() => setPreviewFile({ file, url })}
                                        className="h-8 w-8 shrink-0 overflow-hidden rounded border border-line-subtle bg-surface-subtle cursor-pointer"
                                        title="Preview image"
                                    >
                                        <img src={url} alt={file.name} className="h-full w-full object-cover" />
                                    </button>
                                ) : (
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-primary-soft text-primary">
                                        <Icon size={16} />
                                    </div>
                                )}
                                <div className="flex min-w-0 flex-col">
                                    <span className="truncate text-[length:var(--font-size-base)] font-medium text-ink">{file.name}</span>
                                    <span className="text-[length:var(--font-size-xs)] text-ink-muted font-numeric">{formatFileSize(file.size)}</span>
                                </div>
                            </div>

                            <div className="flex shrink-0 items-center gap-1">
                                {url && (
                                    <button
                                        type="button"
                                        onClick={() => setPreviewFile({ file, url })}
                                        className="rounded p-1 text-ink-muted transition-colors hover:bg-surface-muted hover:text-primary cursor-pointer"
                                        title="Preview"
                                    >
                                        <Eye size={14} />
                                    </button>
                                )}
                                {!disabled && !loading && (
                                    <button
                                        type="button"
                                        onClick={() => handleRemove(idx)}
                                        className="rounded p-1 text-ink-light transition-colors hover:bg-danger-soft hover:text-danger cursor-pointer"
                                        title="Remove"
                                    >
                                        <X size={14} />
                                    </button>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        );
    };

    const renderProgress = () => {
        if (!loading) return null;
        const pct = typeof progress === "number" ? Math.min(100, Math.max(0, progress)) : null;

        return (
            <div className="mt-2 flex flex-col gap-1">
                <div className="flex items-center justify-between text-[length:var(--font-size-xs)] text-ink-muted">
                    <span>Uploading...</span>
                    {pct !== null && <span className="font-semibold font-numeric">{pct}%</span>}
                </div>
                <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-surface-active">
                    {pct !== null ? (
                        <div className="h-full bg-primary transition-all duration-150" style={{ width: `${pct}%` }} />
                    ) : (
                        <div className="absolute inset-y-0 w-2/5 animate-[progress-slide_1.2s_ease-in-out_infinite] rounded-full bg-primary" />
                    )}
                </div>
            </div>
        );
    };

    const singleAvatarFile = files[0];
    const singleAvatarUrl = singleAvatarFile ? previewUrls.get(singleAvatarFile) : undefined;

    return (
        <div className={cn("relative flex flex-col", className)}>
            {label && (
                <label htmlFor={inputId} className="mb-1 block text-[length:var(--font-size-base)] font-semibold text-ink">
                    {label} {required && <span className="text-danger">*</span>}
                </label>
            )}

            <input
                id={inputId}
                ref={inputRef}
                type="file"
                accept={effectiveAccept}
                multiple={multiple}
                disabled={disabled || loading}
                className="hidden"
                onChange={(e) => {
                    if (e.target.files) {
                        handleIncomingFiles(e.target.files);
                    }
                    e.target.value = "";
                }}
            />

            {/* 1. Standard Dropzone */}
            {variant === "dropzone" && (
                <div
                    role="button"
                    tabIndex={disabled ? -1 : 0}
                    onClick={openPicker}
                    onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            openPicker();
                        }
                    }}
                    {...dragProps}
                    className={cn(
                        "relative flex flex-col items-center justify-center rounded text-center select-none focus:outline-none focus:ring-2 focus:ring-primary/20",
                        boxSurfaceClass,
                        dropzoneSizes.pad
                    )}
                >
                    <Upload size={dropzoneSizes.icon} strokeWidth={1.8} className={cn("mb-2 transition-colors", isDragging ? "text-primary" : "text-ink-muted")} />
                    <span className={cn("font-medium text-ink", dropzoneSizes.title)}>{effectiveTitle}</span>
                    {effectiveSubtitle && <span className={cn("mt-0.5 text-ink-light", dropzoneSizes.sub)}>{effectiveSubtitle}</span>}

                    {allowCamera && !disabled && (
                        <div className="mt-3" onClick={(e) => e.stopPropagation()}>
                            <Button
                                type="button"
                                size="xs"
                                variant="secondary"
                                icon={Camera}
                                onClick={() => setCameraOpen(true)}
                            >
                                Take Photo
                            </Button>
                        </div>
                    )}
                </div>
            )}

            {/* 2. Compact Horizontal Dropzone */}
            {variant === "compact" && (
                <div
                    role="button"
                    tabIndex={disabled ? -1 : 0}
                    onClick={openPicker}
                    onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            openPicker();
                        }
                    }}
                    {...dragProps}
                    className={cn(
                        "flex items-center justify-between gap-3 rounded px-3 py-2.5 select-none focus:outline-none focus:ring-2 focus:ring-primary/20",
                        boxSurfaceClass
                    )}
                >
                    <div className="flex min-w-0 items-center gap-2.5">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-primary-soft text-primary">
                            <Upload size={16} />
                        </div>
                        <div className="flex min-w-0 flex-col">
                            <span className="truncate text-[length:var(--font-size-base)] font-medium text-ink">{effectiveTitle}</span>
                            {effectiveSubtitle && <span className="truncate text-[length:var(--font-size-xs)] text-ink-light">{effectiveSubtitle}</span>}
                        </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                        {allowCamera && !disabled && (
                            <Button type="button" size="sm" variant="secondary" icon={Camera} onClick={() => setCameraOpen(true)} />
                        )}
                        <Button type="button" size="sm" appearance="soft" onClick={openPicker} disabled={disabled || loading}>
                            Browse
                        </Button>
                    </div>
                </div>
            )}

            {/* 3. Input-Bar Style File Picker */}
            {variant === "input" && (
                <div className="flex w-full items-center gap-1.5">
                    <div
                        role="button"
                        tabIndex={disabled ? -1 : 0}
                        onClick={openPicker}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                openPicker();
                            }
                        }}
                        {...dragProps}
                        className={cn(
                            "flex flex-1 min-w-0 items-center justify-between overflow-hidden rounded border transition-all select-none focus:outline-none focus:ring-2 focus:ring-primary/20",
                            inputHeight,
                            disabled
                                ? "bg-surface-muted border-line-input text-ink-secondary cursor-not-allowed"
                                : displayError
                                  ? "bg-white border-danger cursor-pointer"
                                  : isDragging
                                    ? "bg-primary-soft/40 border-primary cursor-pointer"
                                    : "bg-white border-line-input hover:border-line-input-hover cursor-pointer"
                        )}
                    >
                        <span className={cn("truncate px-3", files.length > 0 ? "text-ink" : "text-ink-light")}>
                            {files.length === 0
                                ? placeholder
                                : files.length === 1
                                  ? files[0].name
                                  : `${files.length} files selected`}
                        </span>
                        <span className="flex h-full shrink-0 items-center gap-1.5 border-l border-line-input bg-surface-muted px-2.5 font-medium text-ink-secondary">
                            <Upload size={size === "sm" ? 12 : size === "lg" ? 16 : 14} className="shrink-0" />
                            Browse
                        </span>
                    </div>
                    {allowCamera && !disabled && (
                        <Button type="button" size={size === "lg" ? "lg" : size === "sm" ? "sm" : "md"} variant="secondary" icon={Camera} onClick={() => setCameraOpen(true)} />
                    )}
                </div>
            )}

            {/* 4. Button Trigger */}
            {variant === "button" && (
                <div className="flex flex-wrap items-center gap-2">
                    <Button
                        type="button"
                        size={size === "lg" ? "lg" : size === "sm" ? "sm" : "md"}
                        variant="secondary"
                        icon={Upload}
                        pill={pill}
                        disabled={disabled || loading}
                        loading={loading}
                        onClick={openPicker}
                    >
                        {buttonText}
                    </Button>
                    {allowCamera && !disabled && (
                        <Button
                            type="button"
                            size={size === "lg" ? "lg" : size === "sm" ? "sm" : "md"}
                            variant="primary"
                            appearance="soft"
                            icon={Camera}
                            pill={pill}
                            disabled={loading}
                            onClick={() => setCameraOpen(true)}
                        >
                            Camera
                        </Button>
                    )}
                </div>
            )}

            {/* 5. Avatar / Single Photo Box */}
            {variant === "avatar" && (
                <div className="flex items-center gap-3">
                    <div
                        role="button"
                        tabIndex={disabled ? -1 : 0}
                        onClick={openPicker}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                openPicker();
                            }
                        }}
                        {...dragProps}
                        className={cn(
                            "group relative flex shrink-0 items-center justify-center overflow-hidden select-none focus:outline-none focus:ring-2 focus:ring-primary/20",
                            avatarSizes,
                            pill ? "rounded-full" : "rounded",
                            boxSurfaceClass
                        )}
                    >
                        {singleAvatarUrl ? (
                            <>
                                <img src={singleAvatarUrl} alt={singleAvatarFile.name} className="h-full w-full object-cover" />
                                {!disabled && (
                                    <div className="absolute inset-0 flex items-center justify-center bg-surface-dark/50 text-[length:var(--font-size-xs)] font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
                                        Change
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="flex flex-col items-center gap-1 p-2 text-center text-ink-muted">
                                <ImageIcon size={size === "sm" ? 18 : 22} />
                                {size !== "sm" && <span className="text-[length:var(--font-size-2xs)] font-medium">Upload</span>}
                            </div>
                        )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                            <Button type="button" size="sm" variant="secondary" icon={Upload} onClick={openPicker} disabled={disabled || loading}>
                                {singleAvatarFile ? "Change Photo" : "Choose Photo"}
                            </Button>
                            {allowCamera && !disabled && (
                                <Button type="button" size="sm" appearance="soft" icon={Camera} onClick={() => setCameraOpen(true)} disabled={loading}>
                                    Camera
                                </Button>
                            )}
                            {singleAvatarFile && !disabled && !loading && (
                                <Button type="button" size="sm" variant="danger" appearance="text" icon={Trash2} onClick={() => handleRemove(0)}>
                                    Remove
                                </Button>
                            )}
                        </div>
                        <span className="text-[length:var(--font-size-xs)] text-ink-light">{effectiveSubtitle}</span>
                    </div>
                </div>
            )}

            {/* 6. Multi-Photo Gallery Cards */}
            {variant === "card" && (
                <div className="flex flex-wrap items-center gap-2.5" {...dragProps}>
                    {files.map((file, idx) => {
                        const url = previewUrls.get(file);
                        const Icon = getFileIcon(file);

                        return (
                            <div
                                key={`${file.name}-${file.size}-${idx}`}
                                className={cn(
                                    "group relative overflow-hidden rounded border border-line bg-surface-subtle shadow-xs",
                                    cardTileSizes
                                )}
                            >
                                {url ? (
                                    <img src={url} alt={file.name} className="h-full w-full object-cover" />
                                ) : (
                                    <div className="flex h-full w-full flex-col items-center justify-center gap-1 p-2 text-center">
                                        <Icon size={20} className="text-primary" />
                                        <span className="w-full truncate text-[length:var(--font-size-2xs)] text-ink-muted">{file.name}</span>
                                    </div>
                                )}
                                <div className="absolute inset-0 flex items-center justify-center gap-1.5 bg-surface-dark/55 opacity-0 transition-opacity group-hover:opacity-100">
                                    {url && (
                                        <button
                                            type="button"
                                            onClick={() => setPreviewFile({ file, url })}
                                            className="rounded bg-white/90 p-1.5 text-ink hover:bg-white cursor-pointer"
                                            title="Preview"
                                        >
                                            <Eye size={13} />
                                        </button>
                                    )}
                                    {!disabled && !loading && (
                                        <button
                                            type="button"
                                            onClick={() => handleRemove(idx)}
                                            className="rounded bg-white/90 p-1.5 text-danger hover:bg-white cursor-pointer"
                                            title="Remove"
                                        >
                                            <Trash2 size={13} />
                                        </button>
                                    )}
                                </div>
                            </div>
                        );
                    })}

                    {(!maxFiles || files.length < maxFiles) && (multiple || files.length === 0) && (
                        <button
                            type="button"
                            onClick={openPicker}
                            disabled={disabled || loading}
                            className={cn(
                                "flex flex-col items-center justify-center gap-1 rounded select-none focus:outline-none focus:ring-2 focus:ring-primary/20",
                                cardTileSizes,
                                boxSurfaceClass
                            )}
                        >
                            <Plus size={18} className="text-ink-muted" />
                            <span className="text-[length:var(--font-size-xs)] font-medium text-ink-muted">Add Photo</span>
                        </button>
                    )}

                    {allowCamera && !disabled && (!maxFiles || files.length < maxFiles) && (
                        <button
                            type="button"
                            onClick={() => setCameraOpen(true)}
                            disabled={loading}
                            className={cn(
                                "flex flex-col items-center justify-center gap-1 rounded border border-dashed border-primary-border bg-primary-soft/50 text-primary transition-colors hover:bg-primary-soft cursor-pointer",
                                cardTileSizes
                            )}
                        >
                            <Camera size={18} />
                            <span className="text-[length:var(--font-size-xs)] font-medium">Camera</span>
                        </button>
                    )}
                </div>
            )}

            {renderProgress()}
            {renderFileList()}

            {displayError && <span className="mt-1 text-[length:var(--font-size-xs)] text-danger">{displayError}</span>}
            {!displayError && success && <span className="mt-1 text-[length:var(--font-size-xs)] text-success-text">{success}</span>}
            {!displayError && !success && hint && <span className="mt-1 text-[length:var(--font-size-xs)] text-ink-muted">{hint}</span>}

            {allowCamera && (
                <CameraModal
                    isOpen={cameraOpen}
                    onClose={() => setCameraOpen(false)}
                    title={cameraTitle}
                    onCapture={(capturedFile) => {
                        handleIncomingFiles([capturedFile]);
                    }}
                />
            )}

            <Modal
                isOpen={Boolean(previewFile)}
                onClose={() => setPreviewFile(null)}
                title={previewFile?.file.name || "Image Preview"}
                maxWidth="max-w-lg"
            >
                {previewFile && (
                    <div className="flex flex-col items-center gap-2">
                        <img
                            src={previewFile.url}
                            alt={previewFile.file.name}
                            className="max-h-[60vh] w-auto rounded border border-line-subtle object-contain"
                        />
                        <span className="text-[length:var(--font-size-xs)] text-ink-muted font-numeric">
                            {formatFileSize(previewFile.file.size)}
                        </span>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default FileUpload;
