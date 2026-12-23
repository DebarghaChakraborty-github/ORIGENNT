import "react";

// Allow CSS custom properties in style={{ "--image": "url(...)" }} (used heavily by the ported pages).
declare module "react" {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
