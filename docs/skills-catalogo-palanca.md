# Catálogo de skills de Palanca

Generado el 15 dic 2026. 221 skills en `.claude/skills`. Visibles: Claude las ve y las usa solo cuando encajan. Ocultas: no gastan contexto; se usan escribiendo `/nombre`, o Claude las busca aquí cuando una tarea pide esa técnica.

Para cambiar qué se ve: `.claude/settings.json` (`skillOverrides`).

## Base

| Skill | Estado | Para qué |
|---|---|---|
| `algorithmic-art` | oculta, usar /algorithmic-art | Create algorithmic/generative art as code — interactive 2D canvas pieces, SVG line art for pen plotters and laser cutters, three.js/WebGL and shader sketches, a… |
| `animate` | visible | Build an animation from scratch, making the decisions in the order that determines whether it feels right — should it animate at all, what purpose, which tool, … |
| `animate-expo` | oculta, usar /animate-expo | Build animations in React Native and Expo, making the decisions in the order that determines whether they feel right — should it animate, which thread it runs o… |
| `animation-performance` | visible | Keep web animations inside the frame budget — animate composite-only properties, keep motion off the main thread when the page is busy, and find the cause when … |
| `animation-vocabulary` | oculta, usar /animation-vocabulary | Reverse-lookup glossary that turns a vague description of a web animation or motion effect into its exact term ("the bouncy thing when a popover opens" → Pop in… |
| `apple-design` | visible | Apple's approach to interface design and fluid, physical motion, translated for the web. Use when building or reviewing gesture-driven UI, spring animations, dr… |
| `ask-emil` | solo con /comando (así viene) | Ask which skill or flow fits your situation. A router over the skills in this repo. |
| `ask-sonner` | oculta, usar /ask-sonner | Guide to Sonner, the React toast library — install and wire up the Toaster, pick the right toast() call, promise and loading toasts, updating, dismissing and pe… |
| `break-ui` | visible | Try to break a piece of UI by feeding it worst-case data — long names, unbreakable emails, one-letter names, missing fields, huge counts, zero items, long label… |
| `choreograph` | visible | Coordinate several elements that animate together — decide what moves, in what order, how much they overlap, and what stays still — so a group reads as one inte… |
| `design-taste-frontend` | visible | tasteskill 2.5.1, the anti-slop frontend skill. Builds professional company websites at the level of figma.com and x.ai: plain copy in a voice of its own, one s… |
| `emil-design-eng` | visible | Emil Kowalski's design-engineering philosophy for UI polish, component design, animation decisions, and the invisible details that make software feel great. Use… |
| `find-animation-opportunities` | visible | Search a codebase or UI for places that don't animate but should, and reject everything that shouldn't. Read-only; it proposes motion with exact values, it does… |
| `fix-layout-shift` | visible | Find and fix every layout shift in an app — content that jumps when fonts, images, or data arrive, buttons that move right before you click them, text that chan… |
| `gestures` | visible | Build drag, swipe, and sheet interactions that track the finger 1:1 and stay interruptible. Use when building or fixing anything the user drags, swipes, flings,… |
| `hairline-adopt` | oculta, usar /hairline-adopt | Use when someone has an SVG (an icon, a logo, an illustration) and wants it as a Hairline figure, or runs /hairline-adopt with a file. Reads the drawing, rebuil… |
| `hairline-create` | oculta, usar /hairline-create | Use when someone asks for a new Hairline figure, or runs /hairline-create with an idea. Draws one isometric line figure that answers the pointer, in the style a… |
| `hallmark` | visible | Design skill for websites and new pages that look designed, not generated. Use when the user asks to build or design something new, or names Hallmark. Never use… |
| `impeccable` | visible | Use to design, redesign, critique, audit, polish or animate a frontend: websites, landing pages, dashboards, app UI, components, native iOS/Android screens, or … |
| `improve-animations` | visible | Survey a codebase's animation and motion code as a senior motion advisor, then produce a prioritized audit and self-contained implementation plans for other age… |
| `interrupt-ui` | visible | Make every animation interruptible — interrupt each one halfway, find the ones that jump, restart, ignore clicks, or block the page, and fix the cause. Use when… |
| `learn-taste` | solo con /comando (así viene) | Turn a session's design corrections into rules, with their why, in DESIGN.md, a project skill, or a lint check. |
| `mobile-native` | visible | Make a web app feel native on a phone — the small CSS and meta-tag fixes that separate "a website in a browser" from something that feels installed. Covers stic… |
| `pick-ui-library` | solo con /comando (así viene) | Pick the library for a frontend task from a curated list — primitives, toasts, drawers, command menus, OTP, numbers, charts, virtualization, drag and drop, stat… |
| `prototype` | solo con /comando (así viene) | Build multiple genuinely different versions of a UI piece you describe, rendered behind a visual picker so you can flip through them live and promote the one th… |
| `remove-animations` | visible | Find the animations an interface doesn't need and remove them — motion on keyboard actions, high-frequency surfaces, functional data, and decoration with no pur… |
| `review-animations` | solo con /comando (así viene) | Reviews animation and motion code against a high craft bar derived from Emil Kowalski's design engineering philosophy. Default to flagging; approval is earned. |
| `scrolltide-ai-studio` | oculta, usar /scrolltide-ai-studio | Build scroll-driven websites (pinned scroll films, layered parallax scenes, paths that draw themselves, sideways reels) starting from the complete source of rea… |
| `unslop` | visible | Turns vibecoded, AI-looking UI into a designed interface with its own character. Finds a direction from the product itself, then fixes spacing, color, icons, co… |
| `write-swift` | oculta, usar /write-swift | How to write modern Swift well — modeling with value types, Swift 6 data-race safety and approachable concurrency (@concurrent, main-actor-by-default, actors, t… |

## Mengto · interfaz

| Skill | Estado | Para qué |
|---|---|---|
| `audit-ai-design-slop` | visible | Audit websites, apps, screenshots, mockups, and design code for harmful AI-design clichés, generic generated defaults, and established UI defects. Use when the … |
| `black-liquid-glass` | oculta, usar /black-liquid-glass | Build near-black, scene-refracting buttons and popovers over a live WebGL hero. Use for white-label glass controls with locally lit borders and viscous ink that… |
| `design-first-ui-prompting` | visible | Use when you need design-first, spec-driven, skimmable prompts for UI generation. Covers prompt structure, constraints, variations, typography/spacing rules, an… |
| `moss-glass-controls` | oculta, usar /moss-glass-controls | Build Sylva-style dark glass action pills and woodland cards with an inset rim, pale icon well and a gradient that travels around the edge on hover. |
| `no-ai-design-slop` | visible | Prevent and remove generic AI-generated design defaults, incoherent visual choices, and established UI defects while creating, revising, or reviewing websites, … |
| `refract-liquid-glass` | oculta, usar /refract-liquid-glass | Build sharp, draggable liquid-glass panels that bend a live backdrop through a rounded glass lip. Use for scene-aware refraction, responsive rim reflections, an… |
| `segmented-field-menu` | oculta, usar /segmented-field-menu | Create an inset upper-right navigation dock with compact icon-and-label segments, a pale selected segment and a matching footer dock for an editorial landing pa… |
| `shade-glass-button-press` | oculta, usar /shade-glass-button-press | Add fingertip-local press deformation and a refractive release wave to a glass button. Use for taps, held presses, rim shimmer, and synchronized icon or text re… |
| `slipstream-captions` | oculta, usar /slipstream-captions | Recreate the Slipstream cyberpunk caption UI for video lower thirds, Blender breakdowns, or compact web annotations. Use for JetBrains Mono captions with an aci… |

## Mengto · flujo de trabajo

| Skill | Estado | Para qué |
|---|---|---|
| `article-prompts-to-skills` | oculta, usar /article-prompts-to-skills | Convert an article, tutorial, or prompt pack into focused reusable AgentSkills, one independent capability per skill, with portable instructions, example prompt… |
| `audit-reference-originality` | oculta, usar /audit-reference-originality | Audit a website or digital experience against its supplied source references for originality and plagiarism risk. Use when Codex must compare current or histori… |
| `audit-verify-explain-grade-5` | oculta, usar /audit-verify-explain-grade-5 | Audit work, verify claims with concrete evidence, and explain the result in simple grade-5 language. Use when the user asks to review, audit, check, verify, exp… |
| `browser-video-recording` | oculta, usar /browser-video-recording | Create polished 60 fps 4:3 4K browser screen-recording style videos from Codex in-app browser captures, with browser-only crop, natural macOS cursor styling, de… |
| `build-daily-inspiration-sites` | oculta, usar /build-daily-inspiration-sites | Turn a completed daily UI inspiration capture into exactly five original landing-page builds, one per separate Codex task, using Sites. Use when the user asks t… |
| `codex-gpt-image-2-5-flare` | oculta, usar /codex-gpt-image-2-5-flare | Generate or edit artwork with built-in Codex image gen, especially transparent PNG ornaments, game sprites, emblems, and UI graphics. Use when the user requests… |
| `daily-ui-inspiration-capture` | oculta, usar /daily-ui-inspiration-capture | Create a recurring daily UI inspiration capture. Use when the user asks to run, refresh, package, or validate dated UI inspiration bundles, especially for `arti… |
| `elevenlabs-tts` | oculta, usar /elevenlabs-tts | Generate ElevenLabs text-to-speech audio from scripts or inline text using local voice profiles. Use when the user asks for ElevenLabs, text-to-speech, TTS, nar… |
| `generate-reference-inspired-brand-worlds` | oculta, usar /generate-reference-inspired-brand-worlds | Generate multiple original brand campaign worlds from a supplied visual reference while controlling how close the new work feels without copying protected signa… |
| `html-to-interaction-prompts` | oculta, usar /html-to-interaction-prompts | Convert a supplied HTML page or generated HTML reference into a screenshot-backed article containing multiple reusable interaction prompts. Use when the user pr… |
| `implement-fog-of-war` | oculta, usar /implement-fog-of-war | Implement, tune, debug, or validate soft wall-aware fog of war and gameplay perception in Three.js action games. Use for orthographic or isometric visibility ma… |
| `iterate-until-verified` | visible | Apply a prompt-agnostic execution and verification loop to any substantial task while preserving the original request. Use when the user asks to fan out work, u… |
| `optimize-web-animations` | visible | Profile, audit, and optimize frontend page performance with emphasis on animation work, memory-leak risks, long-session slowdowns, CSS animations, canvas/WebGL … |
| `performance-profiling` | oculta, usar /performance-profiling | Guide performance profiling for Apple platform apps with Instruments, Xcode diagnostics, and MetricKit. Use when investigating app hangs, stutters, high CPU, me… |
| `publish-project-to-github` | oculta, usar /publish-project-to-github | Package a finished local project into an intentional GitHub repository, create a strong README and visual preview, push it safely, configure a public GitHub Pag… |
| `stitched-full-page-capture` | visible | Capture or repair reliable full-page screenshots for lazy-loaded, scroll-animated, Framer, WebGL/canvas, or reveal-heavy web pages. Use when full-page screensho… |
| `video-to-superprompt` | oculta, usar /video-to-superprompt | Turn a reference video into a super detailed recreation or inspiration prompt. Use when the user provides, mentions, uploads, links, or points to a video and as… |
| `web-technique-to-skill` | oculta, usar /web-technique-to-skill | Turn a visual or interaction technique you already built into a reusable web-design skill, by isolating the one mechanism that makes it work while reproducing i… |
| `write-like-meng-on-x` | oculta, usar /write-like-meng-on-x | Write, rewrite, review, or continuously refine X/Twitter posts in Meng To's current voice using his deduplicated authored-post corpus, personal and product cont… |
| `x-bookmark-quote-posts` | oculta, usar /x-bookmark-quote-posts | Check a user's latest X/Twitter bookmarks and turn recent saved posts into source-backed quote-post drafts calibrated against the user's latest 100 authored pos… |

## Mengto · técnicas web

| Skill | Estado | Para qué |
|---|---|---|
| `add-mouse-driven-orbit` | oculta, usar /add-mouse-driven-orbit | Add restrained mouse-driven orbit and parallax depth to a Three.js hero by damping one pointer target and splitting it across camera translation, look-at, and s… |
| `add-shader-cursor-trail` | oculta, usar /add-shader-cursor-trail | Add the Shaders WebGPU mouse effect used for the Tidal Commons hero: a white twinkling halftone cursor trail driven by ChromaFlow, masked through a DotGrid, fin… |
| `agency-grid-layout-minimal` | oculta, usar /agency-grid-layout-minimal | Create a minimal agency design system with a disciplined editorial grid, oversized typography, quiet uppercase utility labels, restrained image blocks, and subt… |
| `align-diagonal-guides` | oculta, usar /align-diagonal-guides | Align vertical guide lines to responsive content edges. Join them with mirrored SVG diagonals, precisely centered outline squares and unobtrusive line entrances… |
| `ambient-section-particles` | oculta, usar /ambient-section-particles | Add a restrained particle atmosphere inside one section with configurable shapes, density, gravity, wind, sway, rotation, recycling or settling, pointer disturb… |
| `animate-ink-landscapes` | oculta, usar /animate-ink-landscapes | Reveal a landscape drawing in irregular brush passes on scroll, then settle into the finished wash. Use for illustrated hero and footer backgrounds. |
| `animation-on-scroll` | oculta, usar /animation-on-scroll | Create an on-scroll animation trigger using IntersectionObserver with Tailwind-friendly animation classes and keyframes. Use when asked for scroll-reveal, anima… |
| `animation-systems` | oculta, usar /animation-systems | Use when designing or implementing product-grade web motion like Stripe, Linear, Apple, and Vercel. Covers motion principles, easing/duration defaults, choreogr… |
| `atmosphere-background` | oculta, usar /atmosphere-background | Create a dark atmospheric background with drifting vertical light folds, screen-blended glow, and a concentrated luminous corner or lower-edge bloom. |
| `background-grid-webgl` | oculta, usar /background-grid-webgl | Create a perspective WebGL background grid with fading lines, subtle particle haze, slow forward drift, and gentle camera parallax. |
| `beam-glow-states` | oculta, usar /beam-glow-states | Create React loading, processing, selected, current, focus, and pressed states with the border-beam package's animated edge glow. Use when a card, button, input… |
| `beautiful-shadows` | oculta, usar /beautiful-shadows | Apply exact Tailwind arbitrary shadow utilities for polished, layered neutral elevation. Use when compact cards, controls, panels, popovers, hero media, feature… |
| `blue-cloudy-clean-modern` | oculta, usar /blue-cloudy-clean-modern | Create a clean modern design system with a luminous blue sky atmosphere, soft drifting cloud light, minimal white framing, and serene premium typography. |
| `blue-laser-clean-glass-layout` | oculta, usar /blue-laser-clean-glass-layout | Create a clean dark glass layout system with a thin blue laser atmosphere, frosted premium shells, and polished dashboard structure. |
| `book-serif-index` | oculta, usar /book-serif-index | Create an archival book-reader design system with serif-led pages, mono index navigation, aged paper surfaces, margin notes, and a premium catalog frame. |
| `bright-green-tech-system-webgl` | oculta, usar /bright-green-tech-system-webgl | Create a bright-green technical design system with structured split layouts, hard-framed dark surfaces, mono utility labels, and a prominent WebGL visualization… |
| `build-awwwards-quality-sites` | oculta, usar /build-awwwards-quality-sites | Art-direct and implement distinctive, motion-rich marketing, editorial, portfolio, and landing websites with original reference-inspired imagery, standout heroe… |
| `build-interactive-particle-trail` | oculta, usar /build-interactive-particle-trail | Build a cursor or touch particle interaction that emits by distance along the traveled segment into a recycled GPU point pool, with optional keyboard-triggered … |
| `build-threejs-scroll-worlds` | oculta, usar /build-threejs-scroll-worlds | Build rich, scroll-controlled real-time Three.js experiences as one persistent 3D world whose camera, lighting, atmosphere, materials, objects, DOM story, and i… |
| `build-wireframe-scan-reveal` | oculta, usar /build-wireframe-scan-reveal | Reveal Three.js geometry with an expanding world-space scan whose wire cage leads the solid surface, then burns away. Use for wireframe scanning, radial mesh re… |
| `cinematic-gsap-lenis-motion-system` | oculta, usar /cinematic-gsap-lenis-motion-system | Create premium cinematic web motion systems with GSAP, ScrollTrigger, and Lenis. Use for luxury editorial websites, creative studio portfolios, Awwwards-style i… |
| `cinematic-scroll-storytelling` | oculta, usar /cinematic-scroll-storytelling | Create cinematic scroll-driven landing pages with Lenis smooth scrolling, GSAP ScrollTrigger, scroll-linked progression, staggered text reveals, sticky card sta… |
| `clean-minimal-beige-light-mode` | oculta, usar /clean-minimal-beige-light-mode | Create a clean minimal beige light-mode design system with warm neutral shells, quiet process grids, restrained accent color, and elegant low-contrast structure… |
| `cobejs` | oculta, usar /cobejs | Use when adding a lightweight interactive globe with cobe (canvas setup, markers, interaction, performance, integration with React/Next.js). |
| `company-logos` | oculta, usar /company-logos | Use Iconify Simple Icons logos (64x64) instead of text logos. |
| `compose-a-woodland-landing-page` | oculta, usar /compose-a-woodland-landing-page | Compose a Sylva-style botanical landing page as a six-chapter field guide, alternating light editorial spreads, dark participation cards and live woodland views… |
| `container-lines` | oculta, usar /container-lines | Add vertical container-size guide lines with mini corner squares for precise, structured web layouts. Use when asked for container lines, measured layout guides… |
| `corner-diagonals` | oculta, usar /corner-diagonals | Apply diagonal-cut corners and chamfered edges to buttons, cards, panels, and container shells. Use when a design needs precise geometric framing, sci-fi UI sur… |
| `corner-lasers` | oculta, usar /corner-lasers | Create a corner-anchored laser composition with thin beams, a bright emitter node, bloom, and atmospheric glow or fog. |
| `create-photo-grid-ripples` | oculta, usar /create-photo-grid-ripples | Give a flat photograph a 3D appearance using a depth-warped triangular grid, hover highlights and a click or tap that scatters dots and refracts the photograph.… |
| `css-alpha-masking` | oculta, usar /css-alpha-masking | Apply CSS alpha masking with linear-gradient for horizontal or vertical edge fades (mask-image and -webkit-mask-image). Use when asked for alpha masks, fade edg… |
| `css-border-gradient` | oculta, usar /css-border-gradient | Apply subtle gradient-border treatments for premium web surfaces. Use when cards, pricing panels, nav bars, modals, buttons, or hero surfaces need a refined edg… |
| `dark-blue-contrasting-clean` | oculta, usar /dark-blue-contrasting-clean | Create a dark-blue clean design system with strong contrast, cobalt gradient feature blocks, crisp framed structure, and restrained premium glow. |
| `dark-glass-clean-layout` | oculta, usar /dark-glass-clean-layout | Create a dark glass layout system with frosted premium shells, clean multi-column workspace structure, floating data cards, and restrained atmospheric depth. |
| `design-neoclassical-pages` | oculta, usar /design-neoclassical-pages | Translate painted and engraved references into responsive neoclassical landing pages with paper surfaces, editorial type and working HTML controls. |
| `dither-ascii-ink-hover` | oculta, usar /dither-ascii-ink-hover | Reveal warm dither dots and ASCII marks beneath the pointer on an illustration using intersecting CSS masks. Use for a printed, holographic inspection effect wi… |
| `dither-background` | oculta, usar /dither-background | Create a dark monochrome procedural background with enlarged square pixels and visible Bayer-style ordered dithering. Use when a page needs an atmospheric near-… |
| `dither-laser-dark-mode` | oculta, usar /dither-laser-dark-mode | Create a dark premium design system that combines near-black surfaces, subtle ordered-dither texture, and a thin accent-colored laser atmosphere. |
| `documentary-brutalist-agency` | oculta, usar /documentary-brutalist-agency | Create or redesign creative agency, production studio, architecture, culture, and portfolio websites with billboard typography, hard black-and-white chapters, e… |
| `editorial-portfolio-chapters` | oculta, usar /editorial-portfolio-chapters | Create or redesign creative-studio, agency, photographer, artist, and portfolio websites where project work leads the story. Use for dark editorial shells, full… |
| `editorial-service-booking` | oculta, usar /editorial-service-booking | Create or redesign appointment-based service websites for salons, barbers, spas, wellness studios, clinics, and hospitality brands. Use for warm editorial layou… |
| `editorial-tech` | oculta, usar /editorial-tech | Blend editorial magazine composition with precision product-tech detailing using asymmetrical grids, cinematic media bands, mono utility labels, and restrained … |
| `falling-leaves` | oculta, usar /falling-leaves | Build falling leaves that read as leaves, with each one tumbling on its own axis so it presents a face, thins to an edge, and opens out again, and with its side… |
| `fire-paper-loader` | oculta, usar /fire-paper-loader | Build a burning-paper ring loader whose GLSL flame is drawn by a Worker on an OffscreenCanvas started from the head, so a main thread blocked by the page build … |
| `fold-origami-lettering` | oculta, usar /fold-origami-lettering | Turn a supplied hero title into folded-paper lettering and animate selected facets around real creases. Use for a custom origami wordmark, a single accent fold,… |
| `framed-grid-layout` | oculta, usar /framed-grid-layout | Create minimal framed grid layouts with thin visible boundary lines, L-shaped corner brackets, subtle diagonal line texture, and strict section alignment. Use w… |
| `framed-tech-dark-border-gradient` | oculta, usar /framed-tech-dark-border-gradient | Create a framed dark technical design system with border-gradient shells, asymmetrical grid panels, mono utility labeling, and restrained monochrome atmosphere. |
| `funky-purple-container-tech` | oculta, usar /funky-purple-container-tech | Create a dark container-led technical design system with fuchsia-purple accents, layered rounded shells, crisp frame lines, and playful futuristic focal objects… |
| `generate-ledger-logo-register` | oculta, usar /generate-ledger-logo-register | Generate a family of original fictional wordmarks on a Seedream contact sheet, extract transparent assets, and present them as a partner or studio logo register… |
| `glass-dark-mode-clock` | oculta, usar /glass-dark-mode-clock | Create a dark glass design system with frosted shells, soft beam grids, circular clock-like calibration dials, and precise sci-fi instrument framing. |
| `glass-dark-ui` | oculta, usar /glass-dark-ui | Build dark-mode glassmorphism interfaces with readable contrast, frosted surfaces, and gradient borders using a pseudo-element mask. Use when asked for glass ca… |
| `globe-gl` | oculta, usar /globe-gl | Use when implementing globe.gl (Globe.GL) for 3D globe data visualization with WebGL/ThreeJS, including setup, data layers (points, arcs, polygons, labels), and… |
| `globe-particles` | oculta, usar /globe-particles | Create a globe-like 3D particle visualization with a dense luminous spherical core and thinner orbital ring or flattened disc. Use when a design needs a premium… |
| `gooey-blob-system` | oculta, usar /gooey-blob-system | Create a gooey blob system using SVG filters where multiple shapes merge into a single fluid form. Use overlapping circles combined with a Gaussian blur and col… |
| `gradient-border-flashlight` | oculta, usar /gradient-border-flashlight | Add a pointer-driven flashlight across card groups that lights both the surface and the nearest segment of each gradient border, including adjacent cards across… |
| `gsap` | oculta, usar /gsap | Use when you need to add or debug professional web animations with GSAP (timelines, ScrollTrigger, stagger, transforms) in HTML/CSS/JS/React. Includes patterns … |
| `gsap-scrolltrigger-storytelling` | oculta, usar /gsap-scrolltrigger-storytelling | Build cinematic sticky product storytelling with GSAP ScrollTrigger, progressive UI reveals, scroll-synced animation, smooth interpolation, and immersive sectio… |
| `high-contrast-skeuomorphic-clean` | oculta, usar /high-contrast-skeuomorphic-clean | Create a high-contrast clean skeuomorphic design system with molded dark surfaces, crisp light separation, tactile inset depth, and restrained signal accents. |
| `horizontal-scroll-scenes` | oculta, usar /horizontal-scroll-scenes | Build scene-by-scene chapters that advance left to right on one fixed stage while the user scrolls vertically, with native scroll as the only input. One pure fu… |
| `html-demo` | oculta, usar /html-demo | Show an app working on a web page by drawing it live in HTML instead of recording it. A Mac-style window plays the app step by step, and every frame is a pure f… |
| `image-first-grid-layout` | oculta, usar /image-first-grid-layout | Create an image-led grid design system with full-bleed photography, structural guide lines, anchored content blocks, and restrained technical overlays. |
| `image-to-code` | oculta, usar /image-to-code | Elite website image-to-code skill for Codex. For visually important web tasks, it must first generate the design image(s) itself, deeply analyze them, then impl… |
| `ink-brush-heading` | oculta, usar /ink-brush-heading | Create authentic hand-painted dry-brush ink and calligraphy headings for websites, combining bespoke generated horsehair brush artwork optically extracted into … |
| `landing-page` | oculta, usar /landing-page | Use when designing or rewriting a high-converting landing page (single-offer page) for SaaS/apps/services. Covers structure, layout patterns, conversion strateg… |
| `light-mode-paper-technical` | oculta, usar /light-mode-paper-technical | Create a light-mode technical design system with warm paper surfaces, dark outer framing, subtle diagonal texture, precise bracketed geometry, and restrained ac… |
| `light-threejs-backgrounds` | oculta, usar /light-threejs-backgrounds | Build a real Three.js background with directional light, atmospheric depth and restrained pointer parallax while keeping live foreground headings and controls r… |
| `liquid-metal-border` | oculta, usar /liquid-metal-border | Add and tune animated liquid-metal WebGL borders with the React `metal-fx` package. Use when buttons, icon controls, chips, tabs, cards, or selected surfaces ne… |
| `marquee-loop` | oculta, usar /marquee-loop | Apply seamless infinite marquee loops using duplicated items. |
| `masked-reveal` | oculta, usar /masked-reveal | Create masked staggered word reveals on scroll with GSAP ScrollTrigger. Use when headings, hero copy, section titles, or editorial text should reveal word-by-wo… |
| `matterjs` | oculta, usar /matterjs | Use when implementing 2D physics interactions with Matter.js, including Engine/World setup, Render/Runner configuration, adding bodies and constraints, and scro… |
| `mesh-gradient-dark-blue-clean` | oculta, usar /mesh-gradient-dark-blue-clean | Create a futuristic, premium, clean dark-blue mesh-gradient design system across background rendering, hero shell, navigation, floating nodes, framed sections, … |
| `neoclassical-ledger-ui` | oculta, usar /neoclassical-ledger-ui | Design parchment editorial interfaces with neoclassical object paintings, ledger typography and printed rules. Use for art-directed portfolios, finance showcase… |
| `nested-container-clean-agency` | oculta, usar /nested-container-clean-agency | Create a clean agency design system built from nested containers, with an outer editorial shell, inset dark feature blocks, rounded premium cards, and restraine… |
| `nested-container-frames` | oculta, usar /nested-container-frames | Create a container-in-container layout system using nested frames. Use an outer centered container with visible vertical boundary lines and corner markers. Insi… |
| `number-details` | oculta, usar /number-details | Add decorative 01, 02, 03 numeric detail markers. |
| `operational-enterprise-ai` | oculta, usar /operational-enterprise-ai | Create or redesign enterprise AI, automation, security, and operations product pages that explain system boundaries, approvals, auditability, exceptions, and ro… |
| `orange-clean-paper-saas` | oculta, usar /orange-clean-paper-saas | Create a clean paper-toned SaaS design system with warm neutrals, orange accent signals, rounded premium forms, and polished product illustration surfaces. |
| `paint-ink-on-scroll` | oculta, usar /paint-ink-on-scroll | Animate a transparent background drawing as it first enters the viewport. Use a subject-specific brush path, irregular bristles and wet-to-dry ink for maps, arc… |
| `painted-product-showcase` | oculta, usar /painted-product-showcase | Build interactive HTML product demos over expansive painted landscapes, with translucent neutral panels, sample data, and stateful charts, invoices or budgets. |
| `paper-cinder-transition` | oculta, usar /paper-cinder-transition | Change between pages, chapters or scenes with a paper-burn transition, a ragged ember line that sweeps across the frame, chars the old page ahead of it and reve… |
| `pointer-trail-emitter` | oculta, usar /pointer-trail-emitter | Build a cursor trail whose spacing stays constant at any hand speed, by emitting motes per unit of distance travelled rather than on a timer, so a flick draws t… |
| `pollen-pointer-trail` | oculta, usar /pollen-pointer-trail | Emit a sparse, distance-spaced trail of airborne pollen from the pointer over a woodland scene, with depth drift, short lives and bounded particles. |
| `pricing-page` | oculta, usar /pricing-page | Use when designing or rewriting a high-converting SaaS pricing page (structure, plan design, copywriting, SEO/AEO, FAQs, layout patterns, experiments). Includes… |
| `product-proof-saas` | oculta, usar /product-proof-saas | Create or redesign SaaS and AI product landing pages where a real workflow, interface, or deterministic demo is the central proof. Use for pale atmospheric shel… |
| `progressive-blur` | oculta, usar /progressive-blur | Create a layered CSS progressive blur (top or bottom) using multiple backdrop-filter masks for depth and softness. Use when asked for “progressive blur”, “gradi… |
| `project-scan-ui` | oculta, usar /project-scan-ui | Animate a laser-like optical scan from a Three.js subject into a glass UI, with a shared reveal edge, directional motion blur, timed words and rules, and a usab… |
| `rain-on-controls` | oculta, usar /rain-on-controls | Make rain visibly hit buttons, pills and navigation, gather on curved edges and release as moving drops. Use for contact with UI geometry, including opaque cont… |
| `refract-rain-glass` | oculta, usar /refract-rain-glass | Build liquid glass buttons and panels over a moving scene with wet edges, chromatic refraction, press response and legible HTML labels. Use when the glass must … |
| `relight-windblown-portraits` | oculta, usar /relight-windblown-portraits | Create a portrait with Seedream 5.5, isolate a true transparent PNG, relight it on pointer movement and animate windblown strands with anchored roots. Use for i… |
| `render-depth-snow` | oculta, usar /render-depth-snow | Build small, windblown Three.js snow with optical depth, irregular translucent ice, bokeh and shutter trails. Use for snowfall that looks flat, oversized, round… |
| `reveal-hover-effect` | oculta, usar /reveal-hover-effect | Build cursor-following spotlight reveals that expose a second aligned image through a soft radial mask. Use for hover-to-color, before-and-after, x-ray, materia… |
| `reveal-ink-on-hover` | oculta, usar /reveal-ink-on-hover | Build a local ink-proof reveal under the pointer on a painting or transparent cutout, with aligned artwork, soft brush edges, touch interaction and a keyboard a… |
| `scroll-mesh-survey` | oculta, usar /scroll-mesh-survey | Scrub a narrow topology scan across a visible 3D object and its companion editorial figures. Use when a scroll gesture should disclose surface structure in both… |
| `scroll-progress-timeline` | oculta, usar /scroll-progress-timeline | Turn any ordered process into a data-driven vertical or horizontal scroll story with a base line, progress fill, active step states, responsive collapse, semant… |
| `scroll-scrubbed-object-handoff` | oculta, usar /scroll-scrubbed-object-handoff | Choreograph a reversible scroll handoff between layered illustrations, transforming a held object into multiple moving pieces that land in a second scene. |
| `scroll-scrubbed-visual-sequence` | oculta, usar /scroll-scrubbed-visual-sequence | Build reversible scroll-controlled visual transformations with a pinned or sticky stage, normalized progress, and video, image-sequence, canvas, SVG, or DOM ren… |
| `scroll-scrubbed-word-reveal` | oculta, usar /scroll-scrubbed-word-reveal | Reveal marked-up text word by word as scroll progress advances, while preserving semantic inline links, emphasis, responsive line wrapping, and reduced-motion r… |
| `scroll-world-storytelling` | oculta, usar /scroll-world-storytelling | Turn an article, case study, brand narrative, product journey, or long-form story into a cinematic scroll-driven landing page using one of three renderers: scru… |
| `shaders-cursor-ripples` | oculta, usar /shaders-cursor-ripples | Add cursor-following fluid WebGPU distortion over an existing image with the Shaders library's ImageTexture and CursorRipples components. Use when a hero, galle… |
| `skeuomorphic-ui` | oculta, usar /skeuomorphic-ui | Create skeuomorphic web UI surfaces with layered gradients, stacked inner and outer shadows, reflective gradient borders, micro texture, and embossed text or ic… |
| `solar-duotone-bold` | oculta, usar /solar-duotone-bold | Use Iconify Solar Duotone Bold icon style. |
| `split-layout-technical` | oculta, usar /split-layout-technical | Create a technical split-screen design system with dual panels, fine frame lines, mono metadata, quiet editorial typography, and premium inset surfaces. |
| `staggered-word-reveal` | oculta, usar /staggered-word-reveal | Create subtle editorial word-by-word text reveal animations where each word fades and rises into place once it enters the viewport. Use for premium portfolio he… |
| `sylva-field-guide-layout` | oculta, usar /sylva-field-guide-layout | Lay out a botanical editorial UI with continuous vertical rules, sparse diagonal guides, large lightweight typography and aligned chapter labels and specimen ca… |
| `tailwindcss` | oculta, usar /tailwindcss | Use when designing/implementing UI with Tailwind CSS (layout, typography, responsive, theming, component patterns). Includes quick recipes and conventions for c… |
| `tech-green-dark-mode-modern` | oculta, usar /tech-green-dark-mode-modern | Create a modern dark-mode technical design system with matte-black surfaces, emerald signal accents, mono system labeling, framed dashboard cards, and restraine… |
| `technical-wireframe-info-layout` | oculta, usar /technical-wireframe-info-layout | Create a monochrome technical wireframe design system with exploded 3D structure, connector annotations, sparse information labels, and precise dark diagnostic … |
| `thinking-orbs` | oculta, usar /thinking-orbs | Add accessible animated AI loading and agent-status indicators with the React thinking-orbs library. Use when a chat, copilot, voice, search, generation, or too… |
| `threejs` | oculta, usar /threejs | Use when building or debugging interactive 3D scenes on the web with Three.js (scene/camera/renderer, lights/materials, GLTF loading, controls, performance). He… |
| `threejs-landscape` | oculta, usar /threejs-landscape | Build a live Three.js landscape that stays quiet behind a subject — a noise heightfield on a polar grid so resolution follows the lens, ground coloured by slope… |
| `threejs-towers` | oculta, usar /threejs-towers | Generate architecture procedurally in Three.js and film it assembling — a small geometry vocabulary that builds pagodas, castles, domes and spires from paramete… |
| `threejs-weather` | oculta, usar /threejs-weather | Put weather into a Three.js scene that reads as weather — rain anchored inside the frustum, a storm that is the rain leaned on rather than a second system, ligh… |
| `unicorn-studio` | oculta, usar /unicorn-studio | Use when embedding and customizing Unicorn Studio interactive animations on the web (embed, responsive sizing, performance, layering with UI, fallbacks). |
| `vantajs` | oculta, usar /vantajs | Use when adding animated WebGL background effects with Vanta.js (setup, parameters, resizing, performance, integration in React/Next.js). |
| `webgl-3d-object` | oculta, usar /webgl-3d-object | Create a real 3D WebGL object with geometric mesh depth, physically based material, directional and ambient lighting, perspective camera, subtle rotation, and f… |
| `webgl-landing-steering` | oculta, usar /webgl-landing-steering | Use when creating or refining WebGL-heavy landing pages and you need to steer toward a specific visual outcome (premium, technical, playful, cinematic) while ba… |
| `webgl-laser` | oculta, usar /webgl-laser | Create a fixed full-screen WebGL laser background effect with a thin white-hot vertical core, restrained brand-colored halo, and soft smoky fog around the beam.… |

## Mengto · 3D

| Skill | Estado | Para qué |
|---|---|---|
| `3d-cloth-material` | oculta, usar /3d-cloth-material | Build convincing woven cloth in Three.js, with a thread-level weave normal map, sheen and anisotropic highlights, folds that never stretch the texture, hems wit… |
| `3d-construction-sequence` | oculta, usar /3d-construction-sequence | Animate existing Three.js architecture or equipment assembling from a structural wireframe into finished solids. Use for a replayable 3D build, fabrication sequ… |
| `3d-falling-leaves` | oculta, usar /3d-falling-leaves | Build recognizable falling leaves in world space using instanced geometry, independent tumble, coupled sideways drift, shared wind, scene occlusion, and camera-… |
| `3d-feature-objects` | oculta, usar /3d-feature-objects | Build a responsive feature grid with individual lit 3D objects that turn on hover and ease back into their composed poses. Use for product instruments, tools, o… |
| `3d-floorplan-intro` | oculta, usar /3d-floorplan-intro | Turn any Three.js 3D architectural or spatial scene into a floorplan-first loading intro that begins as a 1:1 drafted archival plan with animated ink/watercolor… |
| `3d-four-seasons` | oculta, usar /3d-four-seasons | Add coordinated spring, summer, fall, and winter states to a 3D scene, blending foliage, sunlight, sky, ground materials, snow, and particles without rebuilding… |
| `3d-harbour-water` | oculta, usar /3d-harbour-water | Build sheltered waterfronts in Three.js with depth-aware reflections of docks and signs, rain rings, boats that ride the swell, and wakes that follow turns. Use… |
| `3d-high-poly-models` | oculta, usar /3d-high-poly-models | Create or integrate highly detailed 3D models with smooth silhouettes, shaped surfaces, believable bevels, and close-up geometry, then prepare suitable runtime … |
| `3d-high-resolution-textures` | oculta, usar /3d-high-resolution-textures | Build sharp, physically coherent high-resolution materials for 3D rendering with appropriate PBR maps, texel density, UV direction, mipmaps, anisotropic filteri… |
| `3d-kasumidera-ultra-realism` | oculta, usar /3d-kasumidera-ultra-realism | Build or art-direct walkable Three.js environments in Kasumidera’s painterly ultra-realism style. Use for warm weathered architecture, layered mountain scenery,… |
| `3d-metal-material` | oculta, usar /3d-metal-material | Build hyperrealistic PBR metal in Three.js: steel, brass, gold, copper and iron as true conductors (metalness 1, measured F0 tint, no albedo) with roughness-var… |
| `3d-modular-buildings` | oculta, usar /3d-modular-buildings | Model human-scale buildings for a real-time 3D environment. Use for believable streets, waterfront districts, modular facades, entrances and rooftops that need … |
| `3d-orbit-inspect-demo` | oculta, usar /3d-orbit-inspect-demo | Make a 3D object lean around on hover and open a full inspect view on click. Hover is a damped, bounded camera lean; click lifts the piece off its bench into th… |
| `3d-paper-material` | oculta, usar /3d-paper-material | Build a paper sheet in Three.js that reads as paper up close — washi, cotton rag or kraft with baked fibre and tooth relief, laid and chain lines, a torn deckle… |
| `3d-retina-resolution` | oculta, usar /3d-retina-resolution | Render a 3D canvas sharply on Retina and HiDPI displays, including explicit 200 percent resolution, synchronized renderer and post-processing sizes, correct poi… |
| `3d-sky-background` | oculta, usar /3d-sky-background | Create a camera-correct sky background for a 3D scene with a procedural atmosphere or panorama, horizon haze, aligned sunlight, and coherent environment lightin… |
| `3d-sky-rays` | oculta, usar /3d-sky-rays | Add sun shafts and crepuscular rays to a Three.js or equivalent 3D scene, using scene occlusion, a projected sun position, controlled foreground spill, and scal… |
| `3d-survey-scan` | oculta, usar /3d-survey-scan | Add a replayable world-space survey pulse to an existing Three.js scene. Use for a cyan scanner that briefly traces mesh edges and passes over solid architectur… |
| `3d-ultra-realistic-water` | oculta, usar /3d-ultra-realistic-water | Build an ultra-realistic open ocean in Three.js with a deep-water Gerstner spectrum shaded per pixel from analytic derivatives, each wave faded at its own pixel… |
| `3d-underwater-god-rays` | oculta, usar /3d-underwater-god-rays | Add volumetric underwater god rays to a Three.js scene, marching one drifting swell field along every view ray at half resolution so the light shafts converge o… |
| `3d-virtual-tour` | oculta, usar /3d-virtual-tour | Build guided and interactive virtual tours through a 3D environment with authored camera paths, room and floor-plan navigation, orbit inspection, smooth mode ha… |
| `3d-wood-lighting-scorecard` | oculta, usar /3d-wood-lighting-scorecard | Light carved wood in a dark room in three.js, with procedural grain and pores, one warm key through a window, soft shadows that touch, light shafts, background … |
| `3d-wood-material` | oculta, usar /3d-wood-material | Build convincing timber for Three.js as one procedural MeshPhysicalMaterial with growth rings, cathedral figure, pores, medullary rays, checks, tool marks, end … |
| `animate-procedural-birds` | oculta, usar /animate-procedural-birds | Build and animate a small bird in Three.js with a recognizable species silhouette, folding wings, independent head and tail motion, grounded toes and a shadow t… |
| `build-a-cyberpunk-room` | oculta, usar /build-a-cyberpunk-room | Build a compact, explorable cyberpunk room in Three.js with practical lighting, a lived-in workbench, a moving exterior and walk-up interactions. |
| `build-readable-3d-books` | oculta, usar /build-readable-3d-books | Build an interactive bookshelf in a 3D scene. Use when a visitor should be able to lift a physical book, read illustrated spreads, turn leaves, switch volumes a… |
| `control-camera-lenses` | oculta, usar /control-camera-lenses | Add photographic focal length, sensor fit, subject tracking and depth-aware shallow focus to a Three.js scene. Use for lens selectors, dolly and zoom shots, eye… |
| `endless-riding-parallax` | oculta, usar /endless-riding-parallax | Use for motorcycle rides and endless runners that need nearby ground to pass quickly while a distant castle or mountain range moves slowly. |
| `forest-floor-specimen` | oculta, usar /forest-floor-specimen | Model an animated 3D botanical study with fern fronds, folded pinnae, a moss cushion and grounded stones for a light editorial Journey section. |
| `hover-particle-dissolve` | oculta, usar /hover-particle-dissolve | Make a hovered 3D surface break into grains around the actual pointer hit and reassemble when the pointer leaves. Use for interactive product models, hero sculp… |
| `interactive-topography` | oculta, usar /interactive-topography | Create thin elevation contours for a historical map and a raised relief view with interactive years, localized hover highlights and a press-triggered seismic pa… |
| `light-a-threejs-workspace` | oculta, usar /light-a-threejs-workspace | Construct a procedural Three.js desk interior with textured furniture, a window and blinds, shadowed volumetric daylight, and coupled lighting presets. |
| `light-shallow-focus-groves` | oculta, usar /light-shallow-focus-groves | Compose a three-dimensional woodland behind a portrait or product hero. Use for sunlit leaves, canopy-cut god rays in morning mist, layered parallax and shallow… |
| `model-threejs-control-icons` | oculta, usar /model-threejs-control-icons | Model and light detailed Three.js icons for small interface controls. Use for miniature objects, physically based materials, and a reusable high-density icon at… |
| `perching-butterfly` | oculta, usar /perching-butterfly | Animate a small 3D butterfly that banks in flight, approaches an actual plant surface, settles with hinged wings and takes off when disturbed. |
| `project-depth-mapped-layers` | oculta, usar /project-depth-mapped-layers | Build a camera-projected 2.5D scene from a still and registered depth, normals, roughness and subject mattes. Use for image-to-Blender scenes with foreground su… |
| `relight-layers-in-blender` | oculta, usar /relight-layers-in-blender | Light and animate camera-projected scene layers in Blender with a moving raking key, mouse-driven cast shadows, wet reflections and a matching clay or dotted-sc… |
| `relight-painted-surfaces` | oculta, usar /relight-painted-surfaces | Add pointer-driven lighting to a 2D painting, sprite, or holographic card using separate depth, normal, and roughness maps. Use for moving highlights on illustr… |
| `ride-particles-and-clouds` | oculta, usar /ride-particles-and-clouds | Use for forward motion through pollen, seeds or rain below moving 3D cloud layers. Tie the atmosphere to the terrain and the light. |
| `rig-modular-characters` | oculta, usar /rig-modular-characters | Turn an existing character design into a modular, animated 3D character with separate face and hair, fitted armor, a Blender control rig, baked hair and cloth, … |
| `scroll-3d-scene-tour` | oculta, usar /scroll-3d-scene-tour | Turn any Three.js 3D scene into an editorial scroll-driven multi-chapter tour where scrolling smoothly glides the camera through distinct parts of the scene wit… |
| `scroll-fisheye-dolly-zoom` | oculta, usar /scroll-fisheye-dolly-zoom | Use for a scroll or pinch camera that widens from a normal lens into a mild fisheye while the rider, vehicle or portrait stays framed. |
| `sculpt-wax-seals` | oculta, usar /sculpt-wax-seals | Make a floating, hand-pressed wax logo in Three.js with an incised mark, rolled edges, subtle morphs and thickness-dependent sunlight. Use when a hero emblem ne… |
| `stage-3d-portraits` | oculta, usar /stage-3d-portraits | Fit and light an interactive, shoulder-cropped 3D portrait in Blender and Three.js. Use when eyes, separate fingers and accessories must survive close inspectio… |
| `woodland-chapter-cameras` | oculta, usar /woodland-chapter-cameras | Stage a live Three.js valley with a creek, instanced trees and layered fog across a hero, story chapter and footer using distinct scroll-driven camera poses. |


## Añadidas el 19 dic 2026 (origen y licencias en `.claude/skills/_externas-19dic.md`)

| Skill | Estado | Para qué |
|---|---|---|
| `offers` | visible | When the user wants to design or improve the offer itself, or asks why it isn't selling or how to add urgency honestly: value stacking, bonuses, guara |
| `pricing` | visible | When the user wants to set pricing and packaging, or asks what to charge, whether to raise prices, or how to move existing customers: tiers, value met |
| `referrals` | oculta, usar /referrals | When the user wants referral and affiliate programs or word of mouth, or asks what to reward, how much to pay, or which loop to start with: refer-a-fr |
| `lead-magnets` | oculta, usar /lead-magnets | When the user wants to plan or improve a lead magnet, or asks what to give away for emails or how much to ask in return (gating, form fields): checkli |
| `free-tools` | oculta, usar /free-tools | When the user wants to plan or build a free tool as marketing, or asks whether a tool idea is worth building or which one to pick: calculators, grader |
| `analytics` | oculta, usar /analytics | When the user wants to set up or audit analytics, or asks whether a metric or number is calculated right, what to track, or how to name events: tracki |
| `ab-testing` | oculta, usar /ab-testing | When the user wants to plan, run, or read A/B tests, or asks a judgement call on one: is the result real, can we stop, which version won, is this wort |
| `seo-audit` | oculta, usar /seo-audit | When the user wants to audit or diagnose SEO, or asks why traffic dropped, a page won't rank, or whether a setup like canonicals, hreflang, or redirec |
| `ai-seo` | oculta, usar /ai-seo | When the user wants to get cited and recommended in AI answers (ChatGPT, Perplexity, AI Overviews), or asks why AI cites a competitor, which content g |
| `onboarding` | oculta, usar /onboarding | When the user wants better onboarding and activation, or asks why new users don't stick or what the first session should do: first-run experience, aha |
| `emails` | oculta, usar /emails | When the user wants to create or improve automated email sequences, or asks what to send, when, or whether an email or flow is working: welcome, onboa |
| `churn-prevention` | oculta, usar /churn-prevention | When the user wants to reduce churn, or asks why customers cancel, whether to offer a discount or pause: cancellation flows, exit surveys, save offers |
| `signup` | oculta, usar /signup | When the user wants better signup, registration, and trial start flows, or asks which fields or steps to cut or whether to require a card: SSO and dro |
| `paywalls` | oculta, usar /paywalls | When the user wants to create or improve in-app paywalls and upgrade moments, or asks when or how hard to ask free users to pay (after they've seen va |
| `launch` | oculta, usar /launch | When the user wants to plan a product or feature launch, or asks whether it's ready, when to announce, or how to get noticed: Product Hunt, beta and e |
| `marketing-plan` | oculta, usar /marketing-plan | When the user wants a full marketing or go-to-market plan for a client, an advised company, or their own product, or asks how to sequence or prioritiz |
| `wq-web-quality-audit` | visible | Run an evidence-led web quality audit covering performance, accessibility, SEO, best practices, and agentic browsing. Use when asked to "audit my site |
| `wq-core-web-vitals` | oculta, usar /wq-core-web-vitals | Optimize Core Web Vitals (LCP, INP, CLS) for better page experience using field and lab evidence. Use when asked to "improve Core Web Vitals", "fix LC |
| `wq-performance` | oculta, usar /wq-performance | Optimize web performance for faster loading and better user experience. Use when asked to "speed up my site", "optimize performance", "reduce load tim |
| `wq-best-practices` | oculta, usar /wq-best-practices | Apply modern web development best practices for security, compatibility, and code quality. Use when asked to "apply best practices", "security audit", |
| `wq-seo` | oculta, usar /wq-seo | Optimize for search engine visibility and ranking. Use when asked to "improve SEO", "optimize for search", "fix meta tags", "add structured data", "si |
| `wq-accessibility` | oculta, usar /wq-accessibility | Audit and improve web accessibility following WCAG 2.2 guidelines. Use when asked to "improve accessibility", "a11y audit", "WCAG compliance", "screen |
| `accessibility-scan` | oculta, usar /accessibility-scan | One page, automated tier — run the web accessibility (a11y) rule engine against a live page and locate every violation it can detect mechanically. Pas |
| `accessibility-audit` | oculta, usar /accessibility-audit | Whole site or product — a full web accessibility (a11y) audit against WCAG 2.2, following the WCAG-EM methodology. Defines scope, samples representati |
| `accessibility-diff` | visible | Regression check — diff a live page's web accessibility (a11y) violations against a baseline. By default it compares your uncommitted changes (stash-b |
| `accessibility-fix` | oculta, usar /accessibility-fix | Remediation only — repair web accessibility (a11y) violations against WCAG 2.2 with a baseline, edit, and verify loop. Takes a target (URL, files, dir |
| `accessibility-inspect` | oculta, usar /accessibility-inspect | One page, hands-on manual tier — drive a live page through the web accessibility (a11y) checks a rule engine can't decide: keyboard operation and focu |
