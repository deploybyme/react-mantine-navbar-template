# Bottom Navbar

A mobile-first **bottom navigation bar** built with **Next.js (App Router)** and **Mantine**. The active tab lifts into a colored floating circle, and a smooth "notch" is cut out of the bar behind it, so the bar appears to cradle the active icon.

## 🚀 Live Demo

**[View the live demo →](https://react-mantine-navbar-template.vercel.app/)**

> Best viewed on a phone or in your browser's mobile device mode.

<!-- Add a screenshot or GIF of the navbar here -->
<!-- ![Bottom navbar demo](./docs/demo.gif) -->

## Features

- **Curved notch indicator**: a CSS radial-gradient mask cuts a circular hole in the bar exactly behind the active tab.
- **Per-tab accent color**: each tab has its own color, and the floating circle changes to match.
- **Animated transitions**: the active icon lifts up and its label fades in.
- **Haptic feedback**: a short vibration (50 ms) on tap, on devices that support it.
- **Route-aware**: the active tab comes from the current URL via `usePathname()`, and nested routes (e.g. `/app/item/issue/123`) still match their parent tab.
- **Safe fallback**: any route that isn't one of the tabs falls back to **Home**.
- **Data-driven**: add, remove or reorder tabs by editing a single array.
- **Responsive "phone frame"**: header, content and navbar are full width on phones and centered at 40% (tablet) or 30% (desktop) width on larger screens.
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

Open [http://localhost:3000](http://localhost:3000). The landing page has a **Go to Navbar Demo** button that takes you to `/app/home`, where the navbar lives. For the best view, use your browser's device toolbar (mobile size), or open the dev server on your phone.

> **Testing on a phone?** `next.config.mjs` currently allows dev origins `localhost` and `127.0.0.1`. To open the dev server from another device on your network, add that device's address to `allowedDevOrigins`.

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
│   ├── page.js                        # Landing page with "Go to Navbar Demo" button
│   └── (pages)/
│       ├── layout.jsx                 # Wraps pages in the mobile layout (client-only)
│       └── app/
│           ├── home/page.jsx
│           ├── allocate/page.jsx
│           └── item/
│               ├── page.jsx
│               ├── issue/page.jsx
│               ├── receive/page.jsx
│               └── scan/page.jsx
├── components/
│   ├── bottom_nav.component.jsx       # The navbar component
│   └── data/data.jsx                  # Tab configuration (MOBILE_NAV, HOME_HREF)
├── layout/
│   └── mobile.layout.jsx              # Mantine AppShell: header, main, navbar in footer
├── provider/
│   ├── app_provider.jsx               # MantineProvider (light scheme by default)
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

### 3. Navigation and haptics

Each tab is a Mantine `UnstyledButton`. On tap it vibrates briefly and navigates with the Next.js router:

```jsx
onClick={() => {
  navigator.vibrate(50);
  router.push(item.href);
}}
```

### 4. Passing state to CSS

The component passes three CSS variables to the bar, and the stylesheet does the rest:

| Variable            | Meaning                        |
| ------------------- | ------------------------------ |
| `--i`               | Index of the active tab        |
| `--n`               | Total number of tabs           |
| `--indicator-color` | Accent color of the active tab |

### 5. The notch

In `navbar.module.css`, `.bar::before` draws the dark background and applies a `radial-gradient` mask. The mask's center `--x` is computed from the active index, the bar padding and the gap between tabs, so the hole sits right behind the floating circle.

```css
.bar::before {
  background: #161A21;
  mask-image: radial-gradient(circle var(--r) at var(--x) var(--y), transparent 98%, #000 100%);
}
```

### 6. Layout

`mobile.layout.jsx` uses Mantine's `AppShell`:

- **Header** (65 px): a placeholder header, ready for your own content.
- **Main**: page content, centered in a column with a light gray (`#f3f3f3`) background. Its height is `100dvh - 145px` (header + footer).
- **Footer** (80 px): holds the navbar with a transparent background, so the notch shows the page behind it.

All three share the same responsive width (`100%` / `40%` / `30%`), which gives the "phone frame" look on desktop.

## Customization

**Add or change a tab**: edit `MOBILE_NAV` in `src/components/data/data.jsx`. Create a matching page under `src/app/(pages)/app/...`.

**Change colors**: update each tab's `color`, or the bar color (`#161A21`) in `navbar.module.css`.

**Change the bar height**: update `h={80}` in `bottom_nav.component.jsx` and `footer={{ height: 80 }}` in `mobile.layout.jsx`. If you change the footer or header height, also update the `calc(100dvh - 145px)` in the main area.

**Change the notch size**: adjust `--r` (hole radius) and the `.indicator` width/height in `navbar.module.css`.

**Turn off vibration**: remove the `navigator.vibrate(50)` call in `bottom_nav.component.jsx`.

> **Heads up:** the notch math in `.bar` assumes Mantine's `xl` padding (`32px`) and default `Group` gap (`16px`). If you change `px` or `gap` on the `Group`, update `--pad` and `--gap` to match, or the notch will drift off-center.

## Browser Notes

`navigator.vibrate` is not supported in Safari (iOS), so the haptic feedback only works on supported browsers such as Chrome on Android.

## License

This project is for demonstration purposes. Add your preferred license here.
