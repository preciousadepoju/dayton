"use client";

import { useState } from "react";

/**
 * A plain <img> inside a duotone panel. If the image fails to load, the
 * panel's gradient remains so nothing ever renders as a broken asset.
 * Uses a native <img> (not next/image) so the static export / preview build
 * needs no image-optimisation server. All sources are bundled in /public.
 */
export default function Photo({
  src,
  alt,
  className = "",
  imgClassName = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`ph ${failed ? "is-failed" : ""} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={imgClassName}
        onError={() => setFailed(true)}
      />
    </div>
  );
}
