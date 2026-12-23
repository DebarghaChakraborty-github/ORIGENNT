import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Markup ported verbatim from the legacy HTML pages: copy keeps its plain apostrophes, and photos
    // are hot-linked external images styled by the legacy CSS (next/image would change their markup).
    files: ["app/(site)/**/*.tsx", "app/(sidebar)/**/*.tsx", "app/(standalone)/**/*.tsx"],
    rules: {
      "react/no-unescaped-entities": "off",
      "@next/next/no-img-element": "off",
      // Links to the homepage are deliberately full page loads (<a href="/">): see lib/fonts/README.md.
      "@next/next/no-html-link-for-pages": "off",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
