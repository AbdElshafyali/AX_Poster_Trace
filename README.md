# AX_Poster_Trace Studio

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![CI](https://github.com/AbdElshafyali/AX_Poster_Trace/actions/workflows/ci.yml/badge.svg)](https://github.com/AbdElshafyali/AX_Poster_Trace/actions/workflows/ci.yml)
[![React 18](https://img.shields.io/badge/React-18.3-61dafb.svg?logo=react&logoColor=white)](https://react.dev/)
[![Vite 5](https://img.shields.io/badge/Vite-5.4-646cff.svg?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06b6d4.svg?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![100% Client-Side](https://img.shields.io/badge/Privacy-100%25_Client_Side-10b981.svg)](#privacy--security)

**AX_Poster_Trace** is an open-source, 100% client-side browser studio for **multi-page A4 poster tiling**, **Sobel edge contour tracing**, **local background removal & manual eraser editing**, **multi-format image/SVG vector export**, and **PWA/Favicon asset generation**.

All image and PDF processing runs locally in the browser using HTML5 Canvas, PDF.js, and jsPDF—no files are uploaded to external servers.

---

## Preview

![AX_Poster_Trace Desktop Studio](ax_portfolio/screenshots/desktop/studio_main_desktop.png)

---

## Key Features

- **Multi-Page A4 Poster Tiling (`1×1` up to `10×10`):** Split high-resolution images or multi-page PDF documents into tiled A4 grids with configurable printer margins, glue overlap (`0–15 mm`), cut guides, and page numbering.
- **Sobel Edge Contour Tracing & Faint Ink Stencil:** Convert photos and illustrations into clean line art with adjustable Sobel sensitivity and ultra-faint ink opacity (`1%–100%`) for hand tracing and stenciling.
- **Local Background Removal & Manual Eraser Studio:** Automatic corner-sampled background removal, Magic Wand flood-fill eraser, manual brush eraser/restore tool with multi-step Undo, auto-trim whitespace, and interactive crop box.
- **Image Transforms & Multi-Format Export:** One-click 90° rotation (CW/CCW), horizontal mirror flip (ideal for transfer stencils), vertical flip, and direct download in **PNG (transparent)**, **WebP**, **JPEG**, and **SVG Vector Outline**.
- **Web Assets & Favicon Pack Generator:** Generate complete favicon, Apple Touch Icon, and PWA icon packs with a live browser tab favicon simulator.
- **Batch Queue & Direct Printing:** Process multiple images and PDF pages in a queue, apply settings across all items, export multi-page PDFs, or print directly.
- **Installable PWA & Keyboard Shortcuts:** Works offline as an installable Progressive Web App with productivity keyboard shortcuts.

---

## Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `Ctrl + Z` | Undo last canvas edit |
| `Ctrl + P` | Open multi-page print preview |
| `R` | Rotate canvas 90° clockwise |
| `H` | Flip horizontal (mirror) |
| `V` | Flip vertical |
| `+` / `-` | Zoom canvas in / out |
| `0` | Reset pan and zoom |

---

## Quick Start

### Prerequisites
- Node.js `>= 18.x`
- npm `>= 9.x`

### Local Development
```bash
git clone https://github.com/AbdElshafyali/AX_Poster_Trace.git
cd AX_Poster_Trace
npm install
npm run dev
```

### Run Tests
```bash
npm test
```

### Production Build
```bash
npm run build
npm run preview
```

---

## Project Structure

```text
AX_Poster_Trace/
├── .github/
│   ├── ISSUE_TEMPLATE/        # Bug report & feature request templates
│   └── workflows/ci.yml       # Automated test & production build workflow
├── public/                    # PWA icons and static assets
├── src/
│   ├── components/poster_trace/
│   │   ├── AX_PosterTraceStudio.jsx
│   │   ├── AX_PosterCanvasPreview.jsx
│   │   ├── AX_PosterControlPanel.jsx
│   │   ├── AX_BackgroundTabPanel.jsx
│   │   ├── AX_TransformExportBar.jsx
│   │   ├── AX_PosterPrintModal.jsx
│   │   ├── AX_WebIconsExporterModal.jsx
│   │   ├── AX_PosterHeader.jsx
│   │   ├── AX_PosterQueueBar.jsx
│   │   └── AX_PosterUploadZone.jsx
│   ├── hooks/
│   │   └── usePosterShortcuts.js
│   └── utils/
│       ├── ax_image_filters.js
│       ├── ax_image_transforms.js
│       ├── ax_bg_remover.js
│       ├── ax_poster_splitter.js
│       ├── ax_pdf_loader.js
│       └── ax_web_assets_generator.js
├── tests/
│   └── image_engine.test.mjs  # Node native unit tests
├── LICENSE
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
└── SECURITY.md
```

---

## Tech Stack

- **UI Framework:** React 18, Tailwind CSS, Lucide Icons
- **Build & PWA:** Vite 5, `vite-plugin-pwa`
- **Image & Document Processing:** HTML5 Canvas API, `pdfjs-dist`, `jspdf`
- **Testing & CI:** Node.js Native Test Runner (`node --test`), GitHub Actions

---

## Privacy & Security

AX_Poster_Trace operates **100% locally in your browser**. No user images, PDFs, telemetry, or API keys are transmitted or required. See [SECURITY.md](SECURITY.md) for responsible disclosure guidelines.

---

## Contributing

Contributions, bug reports, and feature ideas are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) and our [Code of Conduct](CODE_OF_CONDUCT.md) before opening a pull request.

---

## License

Licensed under the [MIT License](LICENSE).
