import { useState } from "react";
import { FileUpload } from "../../components/ui/FileUpload";
import { DemoList } from "./DemoList";
import { gridClass, sizeNames } from "./data";

export function FileUploadDemo() {
    const [images, setImages] = useState<File[]>([]);
    const [docs, setDocs] = useState<File[]>([]);
    const [compactFiles, setCompactFiles] = useState<File[]>([]);
    const [inputFiles, setInputFiles] = useState<File[]>([]);
    const [buttonFiles, setButtonFiles] = useState<File[]>([]);
    const [avatarSquare, setAvatarSquare] = useState<File[]>([]);
    const [avatarRound, setAvatarRound] = useState<File[]>([]);
    const [gallery, setGallery] = useState<File[]>([]);
    const [cameraFiles, setCameraFiles] = useState<File[]>([]);

    return (
        <DemoList
            items={[
                {
                    title: "Photo Dropzone (Default)",
                    content: (
                        <div className="max-w-[456px]">
                            <FileUpload
                                accept="image/*"
                                maxSizeMB={5}
                                value={images}
                                onChange={setImages}
                            />
                        </div>
                    ),
                },
                {
                    title: "Multiple Files & Documents",
                    content: (
                        <div className="max-w-[456px]">
                            <FileUpload
                                label="Attachments"
                                required
                                multiple
                                maxFiles={5}
                                maxSizeMB={10}
                                accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,image/*"
                                title="Drop documents or images here or click to upload"
                                subtitle="PDF, Word, Excel, CSV or Images (Max 10MB each, up to 5 files)"
                                value={docs}
                                onChange={setDocs}
                            />
                        </div>
                    ),
                },
                {
                    title: "Appearances (Dashed, Solid, Soft)",
                    content: (
                        <div className={gridClass}>
                            <FileUpload appearance="dashed" title="Dashed" subtitle="Max size: 5MB" />
                            <FileUpload appearance="solid" title="Solid" subtitle="Max size: 5MB" />
                            <FileUpload appearance="soft" title="Soft" subtitle="Max size: 5MB" />
                        </div>
                    ),
                },
                {
                    title: "Compact Dropzone",
                    content: (
                        <div className="max-w-[456px]">
                            <FileUpload
                                variant="compact"
                                label="Invoice PDF"
                                accept=".pdf,image/*"
                                title="Drop invoice here or browse"
                                subtitle="PDF or Image up to 5MB"
                                value={compactFiles}
                                onChange={setCompactFiles}
                            />
                        </div>
                    ),
                },
                {
                    title: "Input Style",
                    content: (
                        <div className="grid gap-4 md:grid-cols-2">
                            <FileUpload
                                variant="input"
                                label="Single File"
                                placeholder="Choose a file..."
                                value={inputFiles}
                                onChange={setInputFiles}
                            />
                            <FileUpload
                                variant="input"
                                label="Multiple Files + Camera"
                                multiple
                                allowCamera
                                accept="image/*"
                                placeholder="Select or capture photos..."
                            />
                        </div>
                    ),
                },
                {
                    title: "Button Trigger",
                    content: (
                        <div className="grid gap-4 md:grid-cols-2">
                            <FileUpload
                                variant="button"
                                label="Upload Document"
                                buttonText="Upload File"
                                value={buttonFiles}
                                onChange={setButtonFiles}
                            />
                            <FileUpload
                                variant="button"
                                label="Rounded + Camera"
                                pill
                                allowCamera
                                accept="image/*"
                                buttonText="Choose Photo"
                            />
                        </div>
                    ),
                },
                {
                    title: "Avatar / Photo Box",
                    content: (
                        <div className="grid gap-6 md:grid-cols-2">
                            <FileUpload
                                variant="avatar"
                                label="Product Photo (Square)"
                                accept="image/*"
                                maxSizeMB={5}
                                value={avatarSquare}
                                onChange={setAvatarSquare}
                            />
                            <FileUpload
                                variant="avatar"
                                label="Profile Photo (Round + Camera)"
                                pill
                                allowCamera
                                accept="image/*"
                                maxSizeMB={5}
                                value={avatarRound}
                                onChange={setAvatarRound}
                            />
                        </div>
                    ),
                },
                {
                    title: "Photo Gallery Cards",
                    content: (
                        <FileUpload
                            variant="card"
                            label="Product Photos"
                            multiple
                            maxFiles={6}
                            allowCamera
                            accept="image/*"
                            hint="Click + to add photos or use Camera. Hover a photo to preview or remove."
                            value={gallery}
                            onChange={setGallery}
                        />
                    ),
                },
                {
                    title: "Dropzone With Camera Capture",
                    content: (
                        <div className="max-w-[456px]">
                            <FileUpload
                                label="KYC / Site Photo"
                                accept="image/*"
                                multiple
                                allowCamera
                                title="Drop photo here, browse, or take a photo"
                                subtitle="Supports JPG, PNG, WEBP up to 5MB"
                                value={cameraFiles}
                                onChange={setCameraFiles}
                            />
                        </div>
                    ),
                },
                {
                    title: "Sizes",
                    content: (
                        <div className={gridClass}>
                            {sizeNames.map((size) => (
                                <FileUpload
                                    key={size}
                                    size={size}
                                    label={`Size ${size}`}
                                    title={`Drop (${size}) or click`}
                                    subtitle="Max 5MB"
                                />
                            ))}
                        </div>
                    ),
                },
                {
                    title: "States",
                    content: (
                        <div className={gridClass}>
                            <FileUpload
                                label="Error"
                                error="Please upload a valid image file"
                                accept="image/*"
                            />
                            <FileUpload
                                label="Success"
                                success="File uploaded successfully"
                                appearance="solid"
                            />
                            <FileUpload
                                label="Hint"
                                hint="Upload clear front & back photo"
                            />
                            <FileUpload
                                label="Uploading (Progress)"
                                loading
                                progress={65}
                            />
                            <FileUpload
                                label="Disabled"
                                disabled
                            />
                        </div>
                    ),
                },
            ]}
        />
    );
}
