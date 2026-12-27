# Foundation

The initial implementation establishes project infrastructure only. It intentionally does not include the public-facing website UI.

## Animation architecture

- GSAP owns scroll timelines, pinning, parallax, and complex multi-element sequences.
- Motion owns component-level state transitions and micro-interactions.
- GSAP plugins are registered once from the client-only animation module.
- Reduced-motion behavior is provided by CSS and Motion hooks; GSAP sequences should check the user's preference before enabling travel or pinning.

## Asset directories

- `public/assets/automotive`: automotive photography and cutouts.
- `public/assets/textures`: reusable photographic or graphic textures.
- `public/fonts`: locally hosted font files.

Downloaded assets and licensing details are tracked in `ASSET-MANIFEST.md`.
