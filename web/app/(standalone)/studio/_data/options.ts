/* Hero styles and background animations of the old studio.html (section 3), verbatim. */
export type Option = { key: string; name: string };

export const HERO_STYLES: Option[] = [
  { key: "static", name: "Static" },
  { key: "animated", name: "Animated" },
  { key: "particles", name: "Particles" },
  { key: "parallax", name: "Parallax" },
];

export const BG_ANIMS: Option[] = [
  { key: "none", name: "None" },
  { key: "gradient-scroll", name: "Gradient" },
  { key: "particle-drift", name: "Particles" },
  { key: "grid-parallax", name: "Grid" },
  { key: "morph-blobs", name: "Blobs" },
];
