# Parametric Desk Organizer

A builder for ribbed, 3D-printable desk organizers. You assemble an organizer from modules on a desk plan; modules that touch are joined automatically with sliding dovetails, and every module is exported as its own STL.

**Open the builder:** https://gleal42.github.io/parametric-desk-organizer/

| Desk set | Classic trio |
|:---:|:---:|
| ![Desk set template: drawers, notebook slot, pen cup, pen block and tray](docs/images/desk-set.png) | ![Classic trio template: book slot, pen cup and post-it tray](docs/images/classic.png) |

Renders of two starter templates, made from the builder's own geometry with `scripts/dev/preview-parts.js`.

## Modules

| Module | Use |
|--------|-----|
| Compartment | Pen cup, tray, sticky notes, notebook slot, letter sorter. Dividers, sloped front. |
| Tool block | A grid of round or square holes, or slots (pens, markers, SD cards). |
| Device stand | Phone or tablet groove with a back rest and cable notch. |
| Drawers & shelves | A cabinet with sliding drawers or open cubbies. |

Starter templates: Desk set, Classic trio, Phone dock, Mail station, Start empty.

## Using it

- **3D** view to look and select; **Plan** view to drag, resize and snap modules together.
- **Module** tab: size, the module's own options, corner rounding (as the style, or its own up to fully round), rotate, duplicate, delete.
- **Style** tab: ribbed or smooth, rib width, corner rounding, wall, floor, filament colour.
- **Print** tab: printer, joints, gap, parts list with plate fit, **Download STLs** (a ZIP with one STL per part, `design.json` and a README), **Copy design** / **Load design**.
- Undo and redo; the design is saved in the browser.

## How parts fit together

- **Sliding dovetails** are vertical: every part prints upright with no supports and slides onto its neighbours from above. The taller neighbour carries the tabs, the lower one the slots.
- **Gap** sets the clearance between mating faces: 0.10 mm holds by friction, 0.15 mm is normal, 0.20 mm or more is loose and should be glued. **Flat, glued** drops the dovetails for a plain butt joint.
- Outer faces are ribbed and rounded; faces between modules are flat, and a corner stays square where a neighbour touches it.
- Drawers are separate parts that slide into their cabinet with 0.4 mm clearance.

Print one small pair first to check the dovetail fit on your printer before printing a full set.

## Printing

Print every part flat side down with no supports; only cabinet shelves and roofs bridge. Floors are 2.4 mm and walls 2.4 mm plus the ribs by default. A 0.6 mm chamfer at the base helps against elephant's foot. Use the same filament and settings for all parts of one organizer.

## Development

```sh
npm install
npm run build                                   # dist/index.html, a single self-contained page
npm test                                        # geometry checks on random layouts + editor rules
node scripts/export-stl.js desk-set out/        # STLs from a template id or a design.json
pip install trimesh && python3 scripts/check_mesh.py out/*.stl
```

Pushing to `master` runs the tests, builds and deploys `dist/` to GitHub Pages.

## Files

- `src/index.html` – the builder UI. `scripts/build.js` inlines the modules below and the Manifold geometry library into `dist/index.html`.
- `src/modular/catalog.js` – module types, parameters, presets and templates.
- `src/modular/layout.js` – works out joints, dovetail positions, ribs, corners and warnings from the layout.
- `src/modular/kernel.js` – builds watertight meshes with Manifold (WebAssembly) and writes STL and ZIP. Runs in the browser and in Node.
- `src/modular/editor.js` – editing operations (snap, move, resize, rotate, undo).
- `src/modular/kernel-stub.js` – plain-box stand-in for UI work (`KERNEL=stub npm run build`).
- `scripts/export-stl.js` – command-line STL export.
- `scripts/test-geometry.js`, `scripts/test-editor.js` – automated checks.
- `scripts/check_mesh.py` – checks STL files with trimesh.
- `scripts/dev/` – headless-browser flows and preview renders used during development.
- `examples/*.json` – the starter templates as design files (load them with **Load design**).
- `docs/design.md` – how it works: data model, layout rules, geometry contract.

## License

MIT
