import Typography, { type TypographyColor, type TypographyVariant } from "../../components/ui/Typography";
import { DemoList } from "./DemoList";

const headings: TypographyVariant[] = ["display", "h1", "h2", "h3", "h4", "h5", "h6"];

const bodyVariants: { variant: TypographyVariant; label: string }[] = [
    { variant: "subtitle", label: "Subtitle - Customer details and order summary" },
    { variant: "body-lg", label: "Body Large - The quick brown fox jumps over the lazy dog." },
    { variant: "body", label: "Body - The quick brown fox jumps over the lazy dog." },
    { variant: "body-sm", label: "Body Small - The quick brown fox jumps over the lazy dog." },
    { variant: "caption", label: "Caption - Last updated 2 minutes ago" },
    { variant: "overline", label: "Overline - Section name" },
    { variant: "label", label: "Label - Customer name" },
];

const colors: TypographyColor[] = ["default", "muted", "light", "primary", "secondary", "success", "warning", "danger", "info"];

const weights = ["light", "normal", "medium", "semibold", "bold", "extrabold"] as const;

const longText =
    "This is a long text used to show how the text is cut when it does not fit. Customers can see their orders, payments and documents in one place, and the team can follow every step from order to delivery without missing anything.";

const boxClass = "max-w-[456px] rounded border border-line p-3";

const capitalize = (text: string) => text[0].toUpperCase() + text.slice(1);

export function TypographyDemo() {
    return (
        <DemoList
            items={[
                {
                    title: "Headings",
                    content: (
                        <div className="flex flex-col gap-2">
                            {headings.map((variant) => (
                                <Typography key={variant} variant={variant}>
                                    {variant === "display" ? "Display" : `Heading ${variant.slice(1)}`}
                                </Typography>
                            ))}
                        </div>
                    ),
                },
                {
                    title: "Body Text",
                    content: (
                        <div className="flex flex-col gap-2">
                            {bodyVariants.map(({ variant, label }) => (
                                <Typography key={variant} variant={variant} as={variant === "caption" || variant === "overline" ? "p" : undefined}>
                                    {label}
                                </Typography>
                            ))}
                        </div>
                    ),
                },
                {
                    title: "Colors",
                    content: (
                        <div className="flex flex-wrap gap-x-5 gap-y-1">
                            {colors.map((color) => (
                                <Typography key={color} color={color} weight="semibold">
                                    {capitalize(color)}
                                </Typography>
                            ))}
                            <span className="rounded bg-surface-dark px-2">
                                <Typography as="span" color="white" weight="semibold">
                                    White
                                </Typography>
                            </span>
                        </div>
                    ),
                },
                {
                    title: "Weights",
                    content: (
                        <div className="flex flex-wrap gap-x-5 gap-y-1">
                            {weights.map((weight) => (
                                <Typography key={weight} variant="body-lg" weight={weight}>
                                    {capitalize(weight)}
                                </Typography>
                            ))}
                        </div>
                    ),
                },
                {
                    title: "Styles",
                    content: (
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                            <Typography italic>Italic</Typography>
                            <Typography underline>Underline</Typography>
                            <Typography strike>Line Through</Typography>
                            <Typography>
                                <mark className="rounded bg-warning-soft px-1">Marked</mark>
                            </Typography>
                            <Typography>
                                <small className="text-[length:var(--font-size-xs)]">Small</small>
                            </Typography>
                            <Typography>
                                H<sub>2</sub>O and x<sup>2</sup>
                            </Typography>
                            <Typography variant="code">npm run build</Typography>
                            <Typography>
                                Press <kbd className="rounded border border-line-input bg-surface-subtle px-1.5 font-mono text-[length:var(--font-size-xs)] shadow-[0_1px_0_var(--color-line-input)]">Ctrl</kbd> +{" "}
                                <kbd className="rounded border border-line-input bg-surface-subtle px-1.5 font-mono text-[length:var(--font-size-xs)] shadow-[0_1px_0_var(--color-line-input)]">S</kbd>
                            </Typography>
                            <Typography>
                                <abbr title="Goods and Services Tax" className="cursor-help underline decoration-dotted underline-offset-2">
                                    GST
                                </abbr>
                            </Typography>
                        </div>
                    ),
                },
                {
                    title: "Letter Case",
                    content: (
                        <div className="flex flex-wrap gap-x-5 gap-y-1">
                            <Typography transform="uppercase">Upper case</Typography>
                            <Typography transform="lowercase">LOWER CASE</Typography>
                            <Typography transform="capitalize">capitalize each word</Typography>
                        </div>
                    ),
                },
                {
                    title: "Numbers",
                    content: (
                        <div className="flex flex-wrap gap-x-5 gap-y-1">
                            <Typography variant="number">₹ 1,25,430.50</Typography>
                            <Typography variant="number" color="success" weight="semibold">
                                + 12.5%
                            </Typography>
                            <Typography variant="number" color="danger" weight="semibold">
                                - 4.2%
                            </Typography>
                            <Typography variant="h3" as="span" className="font-numeric">
                                5,40,000
                            </Typography>
                        </div>
                    ),
                },
                {
                    title: "Alignment",
                    content: (
                        <div className="flex max-w-[456px] flex-col gap-2">
                            {(["left", "center", "right", "justify"] as const).map((align) => (
                                <div key={align} className="rounded border border-line-subtle p-2">
                                    <Typography align={align} lines={align === "justify" ? 2 : undefined}>
                                        {align === "justify" ? longText : `${capitalize(align)} aligned text`}
                                    </Typography>
                                </div>
                            ))}
                        </div>
                    ),
                },
                {
                    title: "Cut Long Text",
                    content: (
                        <div className="flex flex-col gap-2">
                            <div className={boxClass}>
                                <Typography truncate>{longText}</Typography>
                            </div>
                            <div className={boxClass}>
                                <Typography lines={2}>{longText}</Typography>
                            </div>
                            <div className={boxClass}>
                                <Typography lines={3}>{longText}</Typography>
                            </div>
                        </div>
                    ),
                },
                {
                    title: "Links",
                    content: (
                        <div className="flex flex-wrap gap-x-5 gap-y-1 text-[length:var(--font-size-base)]">
                            <a href="#typography" className="text-primary hover:underline">
                                Normal Link
                            </a>
                            <a href="#typography" className="text-primary underline underline-offset-2">
                                Underline Link
                            </a>
                            <a href="#typography" className="font-semibold text-primary hover:underline">
                                Bold Link
                            </a>
                            <a href="#typography" className="text-ink-muted hover:text-ink hover:underline">
                                Muted Link
                            </a>
                            <a href="#typography" className="text-danger hover:underline">
                                Danger Link
                            </a>
                        </div>
                    ),
                },
                {
                    title: "Lists",
                    content: (
                        <div className="flex flex-wrap gap-10 text-[length:var(--font-size-base)] text-ink">
                            <ul className="list-disc pl-5">
                                <li>Ahmedabad</li>
                                <li>Rajkot</li>
                                <li>Surat</li>
                            </ul>
                            <ol className="list-decimal pl-5">
                                <li>Add customer</li>
                                <li>Create order</li>
                                <li>Send bill</li>
                            </ol>
                            <ul className="flex flex-col gap-1">
                                <li>✓ Order placed</li>
                                <li>✓ Payment received</li>
                                <li className="text-ink-light">○ Delivered</li>
                            </ul>
                            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
                                <dt className="font-semibold">Name</dt>
                                <dd>Customer 1</dd>
                                <dt className="font-semibold">City</dt>
                                <dd>Ahmedabad</dd>
                            </dl>
                        </div>
                    ),
                },
                {
                    title: "Quote",
                    content: (
                        <blockquote className="max-w-[456px] border-l-4 border-primary bg-surface-subtle py-2 pr-3 pl-4">
                            <Typography italic>"Good service and fast delivery. The team was very helpful."</Typography>
                            <Typography variant="caption" as="p" className="mt-1">
                                - Customer 1, Ahmedabad
                            </Typography>
                        </blockquote>
                    ),
                },
                {
                    title: "Code Block",
                    content: (
                        <pre className="max-w-[456px] overflow-x-auto rounded bg-surface-dark p-3 font-mono text-[length:var(--font-size-sm)] leading-5 text-surface-dark-soft">
                            {`<Typography variant="h3" color="primary">\n    Order Details\n</Typography>`}
                        </pre>
                    ),
                },
                {
                    title: "Title & Text Together",
                    content: (
                        <div className="flex max-w-[456px] flex-col gap-1">
                            <Typography variant="overline" color="primary">
                                Sales
                            </Typography>
                            <Typography variant="h4">Monthly Order Report</Typography>
                            <Typography color="muted">Orders, payments and delivery of this month in one place.</Typography>
                        </div>
                    ),
                },
            ]}
        />
    );
}
