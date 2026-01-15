import React from "react"

/**
 * Image component
 * - Sensible defaults: lazy load, async decode, non-draggable
 * - Pass `priority` for LCP/above-the-fold images to load eagerly
 */
export default function Image({
  src,
  alt,
  width,
  height,
  className,
  priority = false,
  decoding = "async",
  draggable = false,
  loading,
  ...rest
}) {
  const resolvedLoading = loading ?? (priority ? "eager" : "lazy")
  const fetchpriority = priority ? "high" : undefined

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      loading={resolvedLoading}
      decoding={decoding}
      fetchpriority={fetchpriority}
      draggable={draggable}
      {...rest}
    />
  )
}

