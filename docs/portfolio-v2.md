# Portfolio V2 review notes

## First read

Milan’s name, stable role, availability, quick links and résumé are delivered in HTML. Selected work bypasses the interlude. Each project pairs a decision with the scope of its evaluation. MiningNiti distinguishes the team award from the solo rebuild. HATF labels its demonstration data, and the contribution history links individual OmniRoute changes.

## Reference study

I inspected the primary sites at desktop and phone sizes in Chromium, including slow, fast and reverse scrolling, hover targets, and destination pages.

- [Matters](https://www.matters.sg/) moves from a dense headline over masked footage to an open footer with an oversized wordmark. Its project detail keeps a short brief beside the imagery. The portfolio separates its contact controls from the decorative name, and gives each project one short text column.
- [Silencio](https://silencio.es/portfolio/) keeps a sparse title and an image strip at opposite edges. Negative space makes changes in the strip legible. Here the project index reserves room to the right of the titles for the active preview. The store landing screen was intermittently blank in desktop captures, so the selected work view and phone layout informed this decision.
- [Bílkovi](https://www.vinarstvibilkovi.cz/) alternates large photographs, a narrower reading column and single-colour transitions. Its tasting page shifts from the hero image into a quiet typographic section. The work and experience chapters use warm paper and the portrait returns to black.
- [Dennis Snellenberg](https://dennissnellenberg.com/) pairs strong type with a single subject. [Rauno Freiberg](https://rauno.me/) isolates one interaction at a time. [Brittany Chiang](https://brittanychiang.com/) keeps role and work history easy to scan. [LLM Visualization](https://bbycroft.net/llm) connects explanation and diagram with explicit navigation. These informed the stable identity, restrained pointer feedback, timeline and lab controls.
- [Bruno Simon](https://bruno-simon.com/) did not finish rendering reliably on the software GPU. Awwwards, FWA and CSS Design Awards were reviewed as galleries only. No reference media or source code was imported.

## Implementation map

- The opening uses Milan’s existing portrait and a Canvas 2D drawing. The same scroll position drives the rings, typography, and passage selection. The five highlighted indices are illustrative. Both MiningNiti examples are fixed simulations with links to the cited regulations.

- The former full-page opacity gate delayed the opening content. The root now renders the route immediately. Local fonts and responsive WebP assets replace remote typography and large PNG requests on the reading path. The original imagery remains available.
- The Three.js instrument batches rounded, bevelled plates into one mesh. The shader shades the metal, optics and conductors. A second draw renders the signal points. The static WebP was captured from this scene. The lab offers a 3D core toggle on both phones and desktops. Stage changes rotate the instrument and separate the plates. The renderer stops offscreen and software WebGL uses scroll-driven frames.
- GSAP ScrollTrigger follows ordinary browser scrolling. Phones with native view timelines use CSS for the lower portrait and media instead. No extra smooth-scroll controller is installed.
- The lab uses a seven-layer SVG interpretation of the core. It illustrates a sample question and the separate upload and evaluation paths. Inspect stage exposes the implementation details. It makes no model requests. Short viewports and reduced motion use direct stage controls.
- The HATF illustration reports the two documented ROC-AUC endpoints on synthetic data. Its curves are decorative. FinSage uses a schematic because the product is private. The other two project visuals are original repository screenshots.

## Review path

Run `npm ci`, `npm run lint`, `npx tsc --noEmit`, and `npm run build`. Start the build with `node .output/server/index.mjs`. The site has no automated test script in package.json.

1. Scroll from the portrait through both type lines and the selection of five passages from twenty. Scroll back and check reduced motion. Switch between both query examples and follow the regulation links.
2. Hover and tab through Work. Check each case study, the MiningNiti simulation, research links and résumé.
3. Move through all seven lab stages by scrolling, then by button. Toggle the 3D view, check pause and fallback, open a technical note, replay and skip to experience.
4. Expand the timeline, inspect the portrait and follow a writing link. Verify mobile tables, code and navigation.
5. Move across the footer name, leave, copy the email and return to the top. Check search with Ctrl/Cmd+K, theme persistence, chat and the contact form without sending a real message.
