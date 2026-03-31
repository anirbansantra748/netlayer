# Netlayer

This workspace is a **plain React application** migrated from Next.js, bundled with **Vite**.

## AI Agent Instructions: Theme Setup
Moving forward, adhere strictly to the visual theme established in the `a.html` file. The original `a.html` design includes premium, aesthetic elements which are central to the application's visual layout.

### Base Colors
- `--bg-dark`: `#12081e`
- `--brand-purple`: `#4a1d6e`
- `--brand-pink`: `#d946ef`

### Typography & Structure
- **Global Font**: `Plus Jakarta Sans`, supplemented by `Syne`, `DM Sans`, and `JetBrains Mono`. Keep fonts modern and sans-serif.
- **Titles**: Use massive font scaling (`clamp(6rem, 24vw, 24rem)`), tight letter spacing (`letter-spacing: -0.05em`), and small line height (`line-height: 0.8`).
- **Layers**: Rely heavily on dual-layer Z-indexing for 3D elements. E.g., placing text between WebGL models (`z-index: 10` for text, `z-index: 0` for background models, `z-index: 20` for foreground overlays).

### Effects & Premium UI Look
- **Glassmorphism**: Use for navigation bars and overlay shells. Example config: `background: rgba(255, 255, 255, 0.7); backdrop-filter: blur(12px);`.
- **Lighting/Glow**: Use vibrant drop-shapes and background blurred circles for glow effects behind text. Example: `#d946ef` blurred at `100px`.
- **Annotations**: The design features SVG hand-drawn annotations (circles, squiggles) over key texts to give a customized, engaging feel.
- **Animations**: GSAP `ScrollTrigger` animations are central to this design. Elements should appear to scale up/down, scrub horizontally, or slide into view on scroll.

## Pages Registry
The following pages are present in the frontend layout:
- `/` - Home
- `/company` - Company details
- `/contact` - Contact information
- `/network` - Network infrastructure map
- `/platform` - Platform overview
- `/privacy-policy` - Privacy policies
- `/products` - Assorted products
- `/resources` - Documentation and resources
- `/solutions` - Targeted use-case solutions
- `/terms-of-service` - Legal terms

*Note: All page components reside under `src/app/` from the original Next.js architecture, but they are now served statically via standard React Router in `src/App.tsx`.*
