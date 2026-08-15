# AlphaTradeX — Site

Immersive, cinematic landing site for [AlphaTradeX](https://github.com/lehamsterdu69-wq/alphatradex),
the open-source autonomous AI trading bot.

> Do anything just gain.

## Stack

- **React + TypeScript + Vite**
- **Three.js + @react-three/fiber + @react-three/drei + maath**
- Self-contained lighting (no external HDRI dependency)

## The experience

A scroll-driven cinematic hero:

```
ROCK BALL  →  ELECTRIC CRACKS  →  ROCK DISINTEGRATION  →  AT LOGO  →  FLOATING ROCK FRAGMENTS  →  CURSOR INTERACTION  →  SCROLL ROTATION
```

The rock ball is built from **real downloaded 3D rock models** (see assets), not
procedural spheres. Cracks are 3D line geometry with additive emissive glow; the
logo is extruded 3D geometry; fragments are instanced rock models repelled by the
cursor with damping.

## 3D assets

All assets live in `public/assets/3d/` and are bundled locally (no runtime
external dependency). See `public/assets/3d/LICENSE.md` for full sources.

- `lunar_rock0.glb`, `lunar_rock1.glb`, `lunar_rock2.glb` — rock models by
  **Andrej Orsula** via [Gazebo Fuel](https://fuel.gazebosim.org), **CC-BY 4.0**.
  Converted from OBJ + PBR textures to optimized GLB (WebP textures, welded/dedup'd).
- `lens.glb`, `bar.glb`, `cube.glb` — primitives for the FluidGlass component.

Conversion scripts live in `scripts/`.

## Development

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build
npm run preview
```

## Accessibility & performance

- WebGL fallback (logo + content remain usable without WebGL)
- `prefers-reduced-motion` reduces rotation, particles, parallax
- Mobile: fewer fragments/particles, lower DPR, low-power WebGL
- Lazy-loaded 3D scene; AdaptiveDpr scaling

## Content fidelity

The monitoring dashboard shows **simulated demo data**, clearly labeled — never
presented as real performance. No fabricated returns, win rates, or statistics.
Env variables in Quick Start match the real `alphatradex` repository.

## License

Site code: MIT. The upstream `alphatradex` repo does not currently declare a
LICENSE file; update `SITE.license` in `src/data/content.ts` if it changes.
