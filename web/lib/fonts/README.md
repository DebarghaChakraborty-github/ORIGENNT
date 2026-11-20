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

Files
- libre-baskerville.ts → libreBaskerville
- outfit-300-600.ts → outfit300to600
- outfit-300-700.ts → outfit300to700
- inter.ts → inter
- playfair-display.ts → playfairDisplay
- dm-mono.ts → dmMono
- dm-sans.ts → dmSans
- cormorant-garamond.ts → cormorantGaramond
