# @qeasysoftwares/qeasy-ui

React UI components with the Qeasy theme. Styles and fonts (Inter, Roboto) are included, so you don't need Tailwind, any CSS import, or font links.

## Install

```bash
npm i @qeasysoftwares/qeasy-ui
```

Requires `react`, `react-dom` (19+) and `lucide-react` in your project.

## Usage

```tsx
import { Button, Toaster } from '@qeasysoftwares/qeasy-ui'

export default function App() {
    return (
        <>
            <Toaster /> {/* place once, at the root of your app */}
            <Button>Save</Button>
        </>
    )
}
```

## Theme colors in your own code

The theme's Tailwind classes (for example `bg-surface`) only work in your own markup if your project sets up Tailwind. Without Tailwind, use the CSS variables instead:

```tsx
<div style={{ background: 'var(--color-surface)' }} />
```
