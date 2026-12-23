"use client";

import { useEffect, useRef, type ImgHTMLAttributes } from "react";

/**
 * <img onerror="this.onerror=null;this.src='…'"> from the old page: swaps to `fallback` once if the
 * image fails — also when it failed before hydration (complete with no pixels).
 */
export default function FallbackImage({
  fallback,
  alt,
  ...rest
}: ImgHTMLAttributes<HTMLImageElement> & { fallback: string }) {
  const ref = useRef<HTMLImageElement>(null);
  const swapped = useRef(false);
  const swap = () => {
    const img = ref.current;
    if (!img || swapped.current) return;
    swapped.current = true;
    img.src = fallback;
  };
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) swap();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <img ref={ref} alt={alt} onError={swap} {...rest} />;
}
