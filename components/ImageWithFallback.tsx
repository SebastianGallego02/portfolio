"use client";

import { useState, type ImgHTMLAttributes, type ReactNode } from "react";

interface ImageWithFallbackProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  /** Rendered instead of the image if it fails to load. */
  fallback?: ReactNode;
}

export function ImageWithFallback({ alt, fallback = null, onError, ...props }: ImageWithFallbackProps) {
  const [didError, setDidError] = useState(false);

  if (didError) return <>{fallback}</>;

  return (
    // Static export: next/image optimization is unavailable, so a plain <img> is intended.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      decoding="async"
      {...props}
      alt={alt}
      onError={(event) => {
        setDidError(true);
        onError?.(event);
      }}
    />
  );
}
