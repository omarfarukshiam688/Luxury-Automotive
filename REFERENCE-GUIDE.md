# Suppose Luxury Automotive — Visual Reference & Design Direction Guide

## Purpose

This guide interprets the supplied screenshots in `references/` for a premium automotive / electric hypercar brand. The references are visual direction, not templates to copy. Preserve the existing screenshot files and folder organization unchanged.

The brand expression should communicate luxury, performance, innovation, precision, and exclusivity. It must not reuse LUXORA, watch-brand, or other previous-project identity, copy, or product claims.

## Source references

The `references/referance_design/` folder contains 11 supplied screenshots spanning product/editorial presentation, restrained commerce layouts, dark dramatic product scenes, spatial composition, typography, and atmospheric layering. Treat each as industry-neutral composition evidence:

- dominant hero object and confident scale;
- restrained navigation and generous breathing room;
- foreground/background separation;
- controlled overlap and depth;
- large editorial typography used selectively;
- interface elements integrated into the composition;
- rich imagery balanced by clean, readable information.

Do not reproduce another brand's logo, name, copy, exact layout, or unrelated subject matter. Adapt the useful principles to hypercar photography and electric-performance storytelling.

## Automotive visual principles

### Hero composition

- Give the vehicle unmistakable scale and a clear focal position.
- Use real, sharp, photorealistic automotive imagery rather than illustrations or iconography.
- Prefer clean side, three-quarter, front-three-quarter, or carefully art-directed track/studio views.
- Keep vehicles physically credible; do not distort proportions or place a low-quality cutout in a premium scene.
- Let a hero vehicle overlap controlled background or atmospheric planes only when the asset quality supports it.

### Layering and depth

Build compositions from a small number of intentional planes:

1. quiet environmental or studio background;
2. atmospheric light, texture, or restrained graphic plane;
3. vehicle/product plane;
4. supporting detail or foreground plane;
5. interface/navigation plane.

Avoid arbitrary z-index escalation, decorative clutter, random floating objects, and overlaps that reduce legibility or vehicle recognition. Decorative layers must not intercept navigation, text, controls, or scrolling.

### Typography and surfaces

- Use a restrained premium type system with a strong display scale and highly readable body text.
- Derive contrast and surfaces from charcoal, near-black, warm neutral, and controlled metallic/chrome accents.
- Avoid excessive gradients, neon effects, glassmorphism, glowing borders, pills, cards, and visual effects.
- Use shadows and surface treatment sparingly; every effect should support hierarchy or physical depth.

## Photography and assets

### Accepted imagery

Photorealistic, high-resolution hypercar/supercar photography or verified premium automotive campaign imagery is preferred. Full-background campaign photography may be used even if there is no transparency.

The three user-provided WhatsApp photographs are the primary supplied-image set:

- **Hero:** white McLaren 720S (`WhatsApp Image 2026-12-27 at 9.36.13 AM.jpeg`) — strongest premium presence, clean dark field, and broad layered-UI compatibility.
- **Performance cinematic:** orange Ferrari 458 Challenge-style car (`WhatsApp Image 2026-12-27 at 9.36.13 AM (1).jpeg`) — use in a full-width motion/performance or featured-vehicle chapter.
- **Editorial featured vehicle:** orange Audi performance coupe (`WhatsApp Image 2026-12-27 at 9.36.12 AM.jpeg`) — use for a premium editorial split composition or engineering/detail storytelling.

These JPG/JPEG files have original backgrounds. Preserve their photographic quality and proportions; crop deliberately, but do not distort or pretend to remove backgrounds.

### Rejected imagery

Do not use:

- cartoons, clipart, icons, logos-as-cars, or vector car illustrations;
- low-quality renders or visibly damaged/poorly cut out assets;
- fake or baked-in "transparent" backgrounds;
- unrelated vehicles or products that undermine a premium hypercar identity;
- watermarked, screenshot, or unclear-rights assets.

### Transparent assets

Transparency is required only when a genuinely suitable photorealistic cutout is needed. Do not accept a PNG/WebP based on filename or page claims. For any candidate:

1. download the actual source file;
2. inspect the real alpha channel programmatically;
3. confirm genuine transparent pixels and inspect edges visually;
4. reject baked-in checkerboards, white/gray backgrounds, halos, and rough cutouts;
5. verify resolution at the intended rendered size;
6. record source URL and license.

If no reputable, genuinely suitable photorealistic transparent cutout can be found, use a licensed full-background photograph and report the asset gap rather than substituting irrelevant imagery.

## Motion

- Motion should reveal, guide, emphasize, or transition; it should not distract or make essential content animation-dependent.
- Use restrained parallax, controlled opacity/scale/position changes, and purposeful scroll storytelling.
- Preserve normal native scrolling and usable controls.
- Use transform and opacity for the smoothest effects.
- Respect `prefers-reduced-motion`: remove or greatly reduce travel and dramatic transitions.
- Keep GSAP scroll sequences and component-level Motion responsibilities separated.

## Responsive behavior

Desktop compositions may use editorial scale and controlled overlaps. Tablet layouts should rebalance objects and text. Mobile layouts should prioritize vehicle visibility, readability, touch targets, and simplified decorative layers. No horizontal overflow or text/vehicle collisions.

## Accessibility and performance

- semantic HTML and logical heading structure;
- keyboard operable controls and visible focus states;
- meaningful alt text for informative vehicle imagery;
- empty alt text for purely decorative imagery;
- sufficient contrast;
- appropriate responsive sizing and intrinsic dimensions;
- lazy-load below-the-fold imagery;
- avoid oversized hero assets and expensive continuous effects;
- preserve usability if optional animation cannot run.

## Reference review checklist

- [ ] Is the vehicle the clear focal point?
- [ ] Does the composition feel premium and automotive-specific?
- [ ] Are depth and overlap intentional rather than decorative clutter?
- [ ] Is typography oversized only where it strengthens hierarchy?
- [ ] Are imagery and cutouts visually credible and sharp?
- [ ] Are source, license, and transparency status understood?
- [ ] Is motion restrained and reduced-motion-safe?
- [ ] Does the layout adapt intentionally across desktop, tablet, and mobile?
- [ ] Can all controls be used by keyboard and touch?

## Asset and claims caution

Do not invent brand models, technical specifications, performance figures, range, warranties, or other claims. Use supplied or verified data only and label placeholders explicitly during development.
