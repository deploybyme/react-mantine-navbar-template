# Bottom Navbar

A mobile-first **bottom navigation bar** built with **Next.js (App Router)** and **Mantine**. The active tab lifts into a colored floating circle, and a smooth "notch" is cut out of the bar behind it, so the bar appears to cradle the active icon.

<!-- Add a screenshot or GIF of the navbar here -->
<!-- ![Bottom navbar demo](./docs/demo.gif) -->

## Features

- **Curved notch indicator**: a CSS radial-gradient mask cuts a circular hole in the bar exactly behind the active tab.
- **Per-tab accent color**: each tab has its own color, and the floating circle changes to match.
- **Animated transitions**: the active icon lifts up and its label fades in.
- **Route-aware**: the active tab comes from the current URL via `usePathname()`, and nested routes (e.g. `/app/item/issue/123`) still match their parent tab.
- **Safe fallback**: any route that isn't one of the tabs falls back to **Home**.
- **Data-driven**: add, remove or reorder tabs by editing a single array.
- **Responsive**: full width on phones, centered at 40% (tablet) or 30% (desktop) width on larger screens.
- **Accessible**: the active tab sets `aria-current="page"`.

## Tabs

| Tab      | Route               | Icon                | Color     |
| -------- | ------------------- | ------------------- | --------- |
| Home     | `/app/home`         | `IconHome2Filled`   | `#2575ff` |
| Allocate | `/app/allocate`     | `IconAdjustments`   | `#40c057` |
| Issue    | `/app/item/issue`   | `IconTruckLoading`  | `#fd7e14` |
| Receive  | `/app/item/receive` | `IconPackageImport` | `#be4bdb` |
| Shelf    | `/app/item/scan`    | `IconScan`          | `#fa5252` |

## Tech Stack

- [Next.js](https://nextjs.org) 16 (App Router)
- [React](https://react.dev) 19 with the React Compiler
- [Mantine](https://mantine.dev) 9 (`@mantine/core`, `@mantine/hooks`)
- [Tabler Icons](https://tabler.io/icons) (`@tabler/icons-react`)
- CSS Modules + PostCSS (`postcss-preset-mantine`, `postcss-simple-vars`)

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm, yarn, pnpm or bun

### Installation

```bash
# install dependencies
npm install

# start the dev server
npm run dev
```
Open [http://localhost:3000/app/home](http://localhost:3000/app/home) in your browser. For the best view, use your browser's device toolbar (mobile size).

Live Demo: Live Demo https://react-mantine-navbar-template.vercel.app/

> The navbar only appears on routes under `/app/...`. The root route (`/`) is a plain placeholder page.

### Other scripts

```bash
npm run build   # production build
npm run start   # run the production build
```

## Project Structure

```
src/
├── app/
│   ├── layout.js                      # Root layout (fonts, Mantine styles, provider)
│   ├── page.js                        # Root page (placeholder)
│   └── (pages)/
│       ├── layout.jsx                 # Wraps pages in the mobile layout (client-only)
│       └── app/
│           ├── home/page.jsx
│           ├── allocate/page.jsx
│           └── item/
│               ├── issue/page.jsx
│               ├── receive/page.jsx
│               └── scan/page.jsx
├── components/
│   ├── bottom_nav.component.jsx       # The navbar component
│   └── data/data.jsx                  # Tab configuration (MOBILE_NAV, HOME_HREF)
├── layout/
│   └── mobile.layout.jsx              # Mantine AppShell, navbar sits in the footer
├── provider/
│   ├── app_provider.jsx               # MantineProvider
│   └── noSSR.component.jsx            # Client-only wrapper
└── style/
    ├── globals.css
    └── navbar.module.css              # Notch mask, indicator, icon/label animations
```

## How It Works

### 1. Tab configuration

All tabs live in `src/components/data/data.jsx`:

```jsx
export const HOME_HREF = "/app/home";

export const MOBILE_NAV = [
  { label: "Home", href: HOME_HREF, icon: IconHome2Filled, color: "#2575ff" },
  // ...
];
```

### 2. Active tab detection

`bottom_nav.component.jsx` reads the current path and finds the matching tab. A tab matches if the path equals its `href` or starts with `href + "/"`. If nothing matches, Home is used.

```jsx
const isMatch = (item) =>
  pathname === item.href || pathname?.startsWith(item.href + "/");
```

### 3. Passing state to CSS

The component passes three CSS variables to the bar, and the stylesheet does the rest:

| Variable            | Meaning                                  |
| ------------------- | ---------------------------------------- |
| `--i`               | Index of the active tab                  |
| `--n`               | Total number of tabs                     |
| `--indicator-color` | Accent color of the active tab           |

### 4. The notch

In `navbar.module.css`, `.bar::before` draws the dark background and applies a `radial-gradient` mask. The mask's center `--x` is computed from the active index, the bar padding and the gap between tabs, so the hole sits right behind the floating circle.

```css
.bar::before {
  background: #161A21;
  mask-image: radial-gradient(circle var(--r) at var(--x) var(--y), transparent 98%, #000 100%);
}
```

### 5. Layout

`mobile.layout.jsx` uses Mantine's `AppShell` and puts the navbar in `AppShell.Footer` with a transparent background, so the notch shows the page behind it.

## Customization

**Add or change a tab**: edit `MOBILE_NAV` in `src/components/data/data.jsx`. Create a matching page under `src/app/(pages)/app/...`.

**Change colors**: update each tab's `color`, or the bar color (`#161A21`) in `navbar.module.css`.

**Change the bar height**: update `h={80}` in `bottom_nav.component.jsx` and `footer={{ height: 80 }}` in `mobile.layout.jsx`.

**Change the notch size**: adjust `--r` (hole radius) and the `.indicator` width/height in `navbar.module.css`.

> **Heads up:** the notch math in `.bar` assumes Mantine's `xl` padding (`32px`) and default `Group` gap (`16px`). If you change `px` or `gap` on the `Group`, update `--pad` and `--gap` to match, or the notch will drift off-center.

## License

This project is for demonstration purposes. Add your preferred license here.
