import { useState } from "react";
import { Camera, Trash2 } from "lucide-react";
import { BottomSheet } from "../../components/ui/BottomSheet";
import Button from "../../components/ui/Button";
import CameraModal from "../../components/ui/CameraModal";
import ConfirmDeleteModal from "../../components/ui/ConfirmDeleteModal";
import { Input } from "../../components/ui/Input";
import Modal from "../../components/ui/Modal";
import { Tooltip } from "../../components/ui/Tooltip";
import { rowClass } from "./data";
import { DemoList } from "./DemoList";

type ModalName =
    | "form"
    | "sm"
    | "md"
    | "noFooter"
    | "noPadding"
    | "long"
    | "locked"
    | "delete"
    | "deleteName"
    | "deleteText"
    | "deleteLoading"
    | "camera"
    | "cameraCrop"
    | "cameraMask"
    | "cameraLocked";

const modalSizes = { sm: "max-w-sm", md: "max-w-md" };

export function ModalDemo() {
    const [open, setOpen] = useState<ModalName | null>(null);
    const [name, setName] = useState("");
    const [date, setDate] = useState("");
    const close = () => setOpen(null);
    // The popup cannot be closed while loading, so it closes by itself
    const showLoading = () => {
        setOpen("deleteLoading");
        setTimeout(close, 1500);
    };
    const button = (modal: ModalName, label: string) => (
        <Button variant="secondary" onClick={() => setOpen(modal)}>
            {label}
        </Button>
    );
    const footer = (
        <>
            <Button variant="secondary" onClick={close}>
                Cancel
            </Button>
            <Button onClick={close}>Save</Button>
        </>
    );

    return (
        <>
            <DemoList
                items={[
                    { title: "Modal", content: <Button onClick={() => setOpen("form")}>Open Popup</Button> },
                    {
                        title: "Modal Sizes",
                        content: (
                            <div className={rowClass}>
                                {button("sm", "Small")}
                                {button("md", "Medium")}
                            </div>
                        ),
                    },
                    {
                        title: "Modal Types",
                        content: (
                            <div className={rowClass}>
                                {button("noFooter", "Without Footer")}
                                {button("noPadding", "Without Padding")}
                                {button("long", "Long Content")}
                                {button("locked", "Close By X Only")}
                            </div>
                        ),
                    },
                    {
                        title: "Confirm Delete Modal",
                        content: (
                            <div className={rowClass}>
                                <Button variant="danger" icon={Trash2} onClick={() => setOpen("delete")}>
                                    Delete Popup
                                </Button>
                                {button("deleteName", "With Name")}
                                {button("deleteText", "Own Text")}
                                <Button variant="secondary" onClick={showLoading}>
                                    Loading
                                </Button>
                            </div>
                        ),
                    },
                    {
                        title: "Camera Modal",
                        content: (
                            <div className={rowClass}>
                                <Button icon={Camera} onClick={() => setOpen("camera")}>
                                    Camera
                                </Button>
                                {button("cameraCrop", "With Crop")}
                                {button("cameraMask", "With Mask")}
                                {button("cameraLocked", "Fixed Shape")}
                            </div>
                        ),
                    },
                ]}
            />

            <Modal isOpen={open === "form"} onClose={close} title="Add Record" footer={footer}>
                <div className="flex flex-col gap-3">
                    <Input label="Name" required placeholder="Enter name" value={name} onChange={(e) => setName(e.target.value)} />
                    <Input label="Date" type="date" className="w-[150px]" value={date} onChange={(e) => setDate(e.target.value)} />
                </div>
            </Modal>
            {(["sm", "md"] as const).map((size) => (
                <Modal key={size} isOpen={open === size} onClose={close} title="Popup Size" maxWidth={modalSizes[size]} footer={footer}>
                    Popup content
                </Modal>
            ))}
            <Modal isOpen={open === "noFooter"} onClose={close} title="Without Footer">
                Popup content
            </Modal>
            <Modal isOpen={open === "noPadding"} onClose={close} title="Without Padding" noPadding>
                Popup content
            </Modal>
            <Modal isOpen={open === "long"} onClose={close} title="Long Content" footer={footer}>
                {Array.from({ length: 40 }, (_, i) => (
                    <p key={i} className="py-1">
                        Line {i + 1}
                    </p>
                ))}
            </Modal>
            <Modal isOpen={open === "locked"} onClose={close} title="Close By X Only" closeOnBackdropClick={false} footer={footer}>
                Outside click and Escape do not close this popup
            </Modal>

            <ConfirmDeleteModal isOpen={open === "delete"} onClose={close} onConfirm={close} />
            <ConfirmDeleteModal isOpen={open === "deleteName"} onClose={close} onConfirm={close} itemName="Customer 1" />
            <ConfirmDeleteModal
                isOpen={open === "deleteText"}
                onClose={close}
                onConfirm={close}
                title="Remove Photo"
                deleteLabel="Remove"
                message="This photo will be removed."
            />
            <ConfirmDeleteModal isOpen={open === "deleteLoading"} onClose={close} onConfirm={close} loading />

            <CameraModal isOpen={open === "camera"} onClose={close} onCapture={close} />
            <CameraModal isOpen={open === "cameraCrop"} onClose={close} onCapture={close} cropOptions />
            <CameraModal isOpen={open === "cameraMask"} onClose={close} onCapture={close} autoCropWithMask />
            <CameraModal isOpen={open === "cameraLocked"} onClose={close} onCapture={close} cropOptions lockAspectRatio />
        </>
    );
}

type SheetName =
    | "simple"
    | "footer"
    | "noTitle"
    | "short"
    | "full"
    | "top"
    | "topFull"
    | "left"
    | "right"
    | "leftFull"
    | "rightFull"
    | "crossOnly"
    | "fullWidth";

export function BottomSheetDemo() {
    const [open, setOpen] = useState<SheetName | null>(null);
    const close = () => setOpen(null);
    const button = (sheet: SheetName, label: string) => (
        <Button variant="secondary" onClick={() => setOpen(sheet)}>
            {label}
        </Button>
    );
    const content = <p className="text-[length:var(--font-size-base)] text-ink">Bottom sheet content</p>;

    return (
        <>
            <DemoList
                items={[
                    { title: "Simple", content: button("simple", "Open Sheet") },
                    { title: "With Footer", content: button("footer", "With Footer") },
                    { title: "Without Title", content: button("noTitle", "Without Title") },
                    { title: "Fixed Height", content: button("short", "Short Sheet") },
                    { title: "Full Screen", content: button("full", "Full Screen") },
                    { title: "Full Width", content: button("fullWidth", "Full Width") },
                    { title: "Close Only With Cross", content: button("crossOnly", "Close Only With Cross") },
                    {
                        title: "From Top",
                        content: (
                            <div className="flex flex-wrap gap-2">
                                {button("top", "Top")}
                                {button("topFull", "Top Full Screen")}
                            </div>
                        ),
                    },
                    {
                        title: "From Side",
                        content: (
                            <div className="flex flex-wrap gap-2">
                                {button("left", "Left")}
                                {button("right", "Right")}
                                {button("leftFull", "Left Full Screen")}
                                {button("rightFull", "Right Full Screen")}
                            </div>
                        ),
                    },
                ]}
            />
            <BottomSheet isOpen={open === "simple"} onClose={close} title="Bottom Sheet">
                {content}
            </BottomSheet>
            <BottomSheet isOpen={open === "footer"} onClose={close} title="Bottom Sheet" footer={<Button onClick={close}>Save</Button>}>
                {content}
            </BottomSheet>
            <BottomSheet isOpen={open === "noTitle"} onClose={close}>
                {content}
            </BottomSheet>
            <BottomSheet isOpen={open === "short"} onClose={close} title="Bottom Sheet" maxHeight="200px">
                {Array.from({ length: 20 }, (_, i) => (
                    <p key={i} className="py-1 text-[length:var(--font-size-base)]">
                        Line {i + 1}
                    </p>
                ))}
            </BottomSheet>
            <BottomSheet isOpen={open === "full"} onClose={close} title="Full Screen" fullScreen>
                {content}
            </BottomSheet>
            <BottomSheet isOpen={open === "fullWidth"} onClose={close} title="Full Width" fullWidth footer={<Button onClick={close}>Save</Button>}>
                {content}
            </BottomSheet>
            <BottomSheet isOpen={open === "crossOnly"} onClose={close} title="Close Only With Cross" closeOnBackdropClick={false}>
                <p className="text-[length:var(--font-size-base)] text-ink">Clicking outside will not close this sheet. Use the cross icon.</p>
            </BottomSheet>
            <BottomSheet isOpen={open === "top"} onClose={close} title="From Top" placement="top">
                {content}
            </BottomSheet>
            <BottomSheet isOpen={open === "topFull"} onClose={close} title="Top Full Screen" placement="top" fullScreen>
                {content}
            </BottomSheet>
            <BottomSheet isOpen={open === "left"} onClose={close} title="From Left" placement="left" footer={<Button onClick={close}>Save</Button>}>
                {content}
            </BottomSheet>
            <BottomSheet isOpen={open === "right"} onClose={close} title="From Right" placement="right" footer={<Button onClick={close}>Save</Button>}>
                {content}
            </BottomSheet>
            <BottomSheet isOpen={open === "leftFull"} onClose={close} title="Left Full Screen" placement="left" fullScreen>
                {content}
            </BottomSheet>
            <BottomSheet isOpen={open === "rightFull"} onClose={close} title="Right Full Screen" placement="right" fullScreen>
                {content}
            </BottomSheet>
        </>
    );
}

const positions = ["top", "right", "bottom", "left"] as const;
const tooltipColors = ["dark", "light", "primary", "success", "danger"] as const;

export function TooltipDemo() {
    return (
        <DemoList
            items={[
                {
                    title: "Positions",
                    content: (
                        <div className={`${rowClass} pl-24`}>
                            {positions.map((position) => (
                                <Tooltip key={position} content={`Tooltip on ${position}`} position={position}>
                                    <Button variant="secondary" className="capitalize">
                                        {position}
                                    </Button>
                                </Tooltip>
                            ))}
                        </div>
                    ),
                },
                {
                    title: "Colors",
                    content: (
                        <div className={rowClass}>
                            {tooltipColors.map((color) => (
                                <Tooltip key={color} content={`${color} tooltip`} color={color}>
                                    <Button variant="secondary" className="capitalize">
                                        {color}
                                    </Button>
                                </Tooltip>
                            ))}
                        </div>
                    ),
                },
                {
                    title: "More Lines",
                    content: (
                        <Tooltip content={"First line\nSecond line\nThird line"}>
                            <Button variant="secondary">3 Lines</Button>
                        </Tooltip>
                    ),
                },
            ]}
        />
    );
}
