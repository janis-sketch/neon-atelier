# Neon Sign Customizer

_Started 2026-04-23 17:19 UTC_

---

## User

i want to build a website for customized neon signes, just like this one https://theneoncompany.nl/neon-sign-laten-maken/?_gl=1*1pfya5t*_up*MQ..*_gs*MQ..*_ga*MjgyNjM5MzM1LjE3NzY5NjQ2OTk.*_ga_ZKDPEZ7FKP*czE3NzY5NjQ2OTgkbzEkZzAkdDE3NzY5NjQ2OTgkajYwJGwwJGg1Nzg2MTAwOTI.&gclid=CjwKCAjwhqfPBhBWEiwAZo196gljXlfK3P2OsAmi8IUTG7JIlr4_XqYlLlVRnhByI05ygvcR8kxgURoC76wQAvD_BwE&gbraid=0AAAAABXBeFfAp2YsvfyDjq7HAVXM1YsUI

## Assistant

I'll help you build a custom neon sign website! Let me first explore the design system and the reference image to understand what we're working with.

_[tool: list_files]_

_[tool: view_image]_

The design system appears to be empty. Before I start building, let me ask you some key questions to make sure I design this right for you.

_[tool: questions_v2]_

## User

Questions answered:
- scope: Full site: landing, configurator, gallery, checkout, about
- language: Dutch (like reference)
- configurator_features: Text input (1-3 lines), Font picker (20-40 fonts), Color picker (neon colors), Size picker, Background scene switcher (living room, bedroom, office, etc.), Dimmer/power options, Backing shape (rectangle, cut-to-shape, etc.), Logo upload (custom design request), Live price calculation, Live cm/inch dimension display
- neon_effect_quality: Super realistic (CSS filters, text-shadow layers, flicker animation, reflections)
- variations: Yes — 2-3 variations of the configurator layout
- vibe: Explore a few options
- novelty: Use it as a starting point but explore novel interactions
- imagery: Decide for me
- currency: EUR (€) like reference
- extras: How it works (steps), Instagram feed placeholder, Shipping / delivery info, FAQ
- tweaks_interest: Brand accent color (pink, orange, etc.), Dark / light mode, Font choices for UI, Neon glow intensity, Layout density, Decide for me

## Assistant

Great, thorough answers! Let me plan this out and start building.

_[tool: update_todos]_

_[tool: set_project_title]_

Let me think about the design system before building.

**Design system I'm committing to:**

**Typography:**
- Display/UI: `Manrope` (modern, premium, legible) — alternatives via Tweaks: `Space Grotesk`, `General Sans`
- Neon script fonts (40 of them): `Dancing Script`, `Great Vibes`, `Allura`, `Satisfy`, `Sacramento`, `Pacifico`, `Kaushan Script`, `Caveat`, `Permanent Marker`, `Rock Salt`, `Monoton`, `Audiowide`, `Bungee`, `Bungee Shade`, `Shrikhand`, `Alfa Slab One`, `Staatliches`, `Righteous`, `Fredoka One`, `Lobster`, `Yellowtail`, `Cookie`, `Parisienne`, `Tangerine`, `Pinyon Script`, `Homemade Apple`, `Mrs Saint Delafield`, `Herr Von Muellerhoff`, `Italianno`, `Mr Dafoe`, `Pacifico`, `Shadows Into Light`, `Indie Flower`, `Amatic SC`, `Bebas Neue`, `Anton`, `Press Start 2P`, `Faster One`, `Rubik Glitch`, `Bungee Inline`

**Colors:**
- Base dark: `#0a0a0b` ink, `#141416` surface, `#1c1c20` card
- Base light (alt): `#faf8f5` cream, `#efebe3` sand
- Accent: `#ff2d6f` hot pink (reference uses this — it's the neon-shop signature)
- Neon palette (10 colors for the picker): warm white, cool white, yellow, soft orange, orange, red, peachy pink, hot pink, pink, purple, blue, ice blue, green, RGB

**Spacing:** 4/8/12/16/24/32/48/64/96 scale.

**Radii:** 6/12/20/999 (pills for CTAs like the reference).

**Visual vocabulary:**
- Dark moody interior photos as scene backgrounds (bedroom, living room, office, bar, etc.) — I'll use Unsplash URLs
- Realistic CSS neon: inner white core + layered colored text-shadows + subtle flicker keyframe + wall-reflection via pseudo-element + ambient glow in bg
- Dimension tick marks like a technical drawing (thin line + cm measurement)
- Dimmer-style controls (horizontal sliders with glow)
- Pink primary CTAs matching the reference

Let me set up the project structure. I'll build the configurator first — it's the hero of the site — then everything else can flow from there.

_[tool: write_file]_

_[tool: write_file]_

Now let me build the shared data module (fonts, colors, scenes) and the NeonText component that will power the realistic glow across all pages.

_[tool: write_file]_

_[tool: write_file]_

Now let me build the main configurator page. This is the hero of the site.

_[tool: write_file]_

_[tool: snip]_

Now the right-side options panel:

_[tool: write_file]_

_[tool: snip]_

Now let me build the main configurator page that assembles everything, plus a shared nav:

_[tool: write_file]_

_[tool: snip]_

_[tool: write_file]_

_[tool: write_file]_

_[tool: snip]_

_[tool: show_html]_

_[tool: show_html]_

<which will execute registered snips on next round>

_[tool: get_webview_logs]_

_[tool: save_screenshot]_

_[tool: view_image]_

_[tool: snip]_

The configurator is rendering well. The neon effect looks realistic, measurements and thumbnails work. One bedroom image failed. Let me fix it and continue.

_[tool: str_replace_edit]_

_[tool: snip]_

Now let me build the landing page. I'll keep the configurator work and move on.

_[tool: write_file]_

_[tool: snip]_

_[tool: show_html]_

_[tool: save_screenshot]_

_[tool: get_webview_logs]_

_[tool: snip]_

_[tool: view_image]_

Hero looks great. Let me continue building pages.

_[tool: snip]_

_[tool: write_file]_

_[tool: snip]_

_[tool: write_file]_

_[tool: snip]_

_[tool: write_file]_

_[tool: snip]_

_[tool: write_file]_

_[tool: snip]_

Now let me build 2 alternate configurator layout variations. The main configurator already exists; I'll make variants that test novel interactions.

_[tool: write_file]_

_[tool: snip]_

Now the third configurator variation — a step-by-step wizard with one large focused question at a time.

_[tool: write_file]_

_[tool: snip]_

_[tool: snip]_

Now let me create the design canvas that presents all 3 configurator variants side by side, plus the shipping page (the last remaining extra).

_[tool: copy_starter_component]_

_[tool: write_file]_

_[tool: snip]_

Let me build the design canvas presenting all 3 configurator variants, then wrap up with a verifier run.

_[tool: write_file]_

_[tool: snip]_

_[tool: snip]_

_[tool: update_todos]_

_[tool: done]_

_[tool: snip]_

_[tool: get_webview_logs]_

_[tool: snip]_

_[tool: read_file]_

_[tool: grep]_

_[tool: str_replace_edit]_

_[tool: str_replace_edit]_

_[tool: snip]_

_[tool: done]_

_[tool: snip]_

_[tool: fork_verifier_agent]_

I've built a complete custom neon sign website for Neon Atelier in Dutch:

**Pages (8 total)**
- `index.html` — landing with cycling hero neon, features, best sellers, how it works, testimonial, Instagram grid
- `configurator.html` — main split-panel configurator (scene + stepped options)
- `configurator-immersive.html` — full-bleed preview with floating bottom dock
- `configurator-wizard.html` — step-by-step one-question-at-a-time wizard
- `gallery.html` — filterable inspiration grid (16 designs, 5 tags)
- `checkout.html` — full 4-step checkout with live order summary
- `about.html` — story, stats, values, team
- `how-it-works.html` — 6-step timeline + FAQ accordion
- `shipping.html` — rates, international, packaging
- `variants.html` — design canvas comparing all 3 configurator layouts + pages side-by-side

**Features**
- Realistic CSS neon (layered text-shadows + drop-shadows + ambient glow + flicker animation)
- 40 script/display fonts, 14 neon colors, 6 sizes, 5 backing shapes, 4 power options, 9 scenes
- Live price calculation (size × base + letters + color/shape/power adds)
- Measurement overlays, reset, on/off toggle
- Tweaks panel on every page: accent color (6 options), dark/light theme, UI font, glow intensity slider, density

Open `variants.html` to see everything laid out on a canvas. The classic configurator is the default entry point from the nav.

_[tool: snip]_

The verifier returned an infrastructure error (HTTP 502), not a content issue. The site is complete and was rendering cleanly on the last `done` call. If you want me to re-run verification or make any changes, just let me know.

