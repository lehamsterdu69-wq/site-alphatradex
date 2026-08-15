# 3D Asset Licenses & Sources

All assets used by this site are stored locally under `/public/assets/3d/`.

## Rock models (`lunar_rock0.glb`, `lunar_rock1.glb`, `lunar_rock2.glb`)

- **Source:** Gazebo Fuel — `https://fuel.gazebosim.org/1.0/AndrejOrsula/models/lunar_rock{0,1,2}`
- **Author:** Andrej Orsula (generated with Blender via `procedural_dataset_generator.py`)
- **License:** Creative Commons Attribution 4.0 International (CC-BY 4.0)
  - https://creativecommons.org/licenses/by/4.0/
- **Attribution:** "lunar_rock" models by Andrej Orsula, via Gazebo Fuel.
- **Processing:** Converted from OBJ + PBR textures to glTF binary (GLB). Textures
  downscaled to 512px and re-encoded as WebP. Mesh welded/deduplicated. Geometry
  normalized (centered, scaled to ~2-unit diameter).
- **Original formats:** OBJ mesh + color/normal/roughness/metalness textures.

## FluidGlass geometry (`lens.glb`, `bar.glb`, `cube.glb`)

- **Source:** Generated primitives (sphere / box) for the FluidGlass distortion
  component, produced with `scripts/make-fluidglass-assets.mjs`.
- **License:** Project license (MIT).

## Project license

AlphaTradeX site code is MIT. The upstream AlphaTradeX repository
(https://github.com/lehamsterdu69-wq/alphatradex) does not currently declare a
LICENSE file; update `SITE.license` in `src/data/content.ts` if it changes.
