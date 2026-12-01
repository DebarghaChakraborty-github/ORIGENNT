# Fonts (next/font, self-hosted)

One file per font **on purpose**: importing a next/font module registers its @font-face rules under the real
family name ("Inter", "Outfit", …), and the old pages refer to those names directly in their CSS. A shared
module would load every font on every page — that is what made the homepage text wider in Phase 1 (its CSS
names "Inter" but the old homepage never loaded it, so the system font was used).

Rules
- Import only the font(s) the old page loaded, from its own file, and put `font.variable` on the page's
  root element (this makes sure the @font-face CSS is included):
  `import { outfit300to600 } from "@/lib/fonts/outfit-300-600";`
- Weights must match the old page's Google Fonts URL exactly (a page that loaded Outfit only up to 600 must
  not get a real 700). Need another weight set? Add a new file; don't widen an existing one.
- Never import fonts in app/layout.tsx or a group layout.
- Links from pages that self-host Inter back to the homepage must be full page loads (plain <a href="/">).

Files (each comment says which old pages use it)
- `cormorant-garamond-400-600.ts` → `cormorantGaramond400to600` — Cormorant Garamond ital,wght@0,400;0,500;0,600;1,400;1,500 — affiliate (+ italic 500) and studio. next/font loads every weight in both styles, so italic 500/600 may be extra.
- `dm-mono.ts` → `dmMono` — DM Mono ital,wght@0,300;0,400;0,500;1,300 — insights.
- `dm-sans-italic.ts` → `dmSansItalic` — DM Sans ital,opsz,wght@0,9..40,300..700;1,9..40,400 — affiliate (variable font with the optical-size axis, both styles).
- `dm-sans.ts` → `dmSans` — DM Sans opsz,wght@9..40,300..600 — insights (variable font with the optical-size axis).
- `dm-serif-display.ts` → `dmSerifDisplay` — DM Serif Display (400) — studio.
- `fraunces.ts` → `fraunces` — Fraunces ital,wght@0,500;0,600;1,400 — studio.
- `ibm-plex-mono.ts` → `ibmPlexMono` — IBM Plex Mono wght@400;500 — studio.
- `inter.ts` → `inter` — Inter wght@300;400;600;700;800;900 — what-is-management-consulting (management-c.html).
- `libre-baskerville.ts` → `libreBaskerville` — Libre Baskerville ital,wght@0,400;0,700;1,400 — the sidebar pages.
- `outfit-300-600.ts` → `outfit300to600` — Outfit wght@300;400;500;600 — about, services, strategy, privacy-policy.
- `outfit-300-700.ts` → `outfit300to700` — Outfit wght@300;400;500;600;700 — our-approach, organizational-design, terms-of-use, insight.
- `outfit-300-900.ts` → `outfit300to900` — Outfit wght@300..900 — growth, growth_v2, business-registration, growth-leak-audit, management-consulting_, web_digital, web_digital_v2.
- `playfair-display-600-700.ts` → `playfairDisplay600to700` — Playfair Display ital,wght@0,600;0,700;1,500 — studio. (Both styles at 500–700; extras unused.)
- `playfair-display.ts` → `playfairDisplay` — Playfair Display ital,wght@0,400;0,500;0,700;1,400;1,500 — insights.
- `space-grotesk.ts` → `spaceGrotesk` — Space Grotesk wght@400;500;600;700 — studio.
- `caveat-600.ts` → `caveat600` — Caveat wght@600 — launchpad.
- `inter-400-800.ts` → `inter400to800` — Inter wght@400;500;600;700;800 — HR login.
- `libre-baskerville-400-700.ts` → `libreBaskerville400to700` — Libre Baskerville wght@400;700 (no italic) — HR login.
- `plus-jakarta-sans.ts` → `plusJakartaSans` — Plus Jakarta Sans wght@400;500;600;800 — launchpad.
