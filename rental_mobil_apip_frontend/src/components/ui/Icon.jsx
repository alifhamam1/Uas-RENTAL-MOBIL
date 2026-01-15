import React from "react"

/**
 * Icon component (Lucide-friendly wrapper)
 * - Usage: import { Bell } from 'lucide-react';
 *          <Icon icon={Bell} size={20} className="text-gray-500" />
 * - Keeps tree-shaking intact by accepting the icon component directly.
 */
export default function Icon({
  icon: IconComp,
  size = 20,
  strokeWidth = 2,
  className,
  ariaLabel,
  ...rest
}) {
  if (!IconComp) return null
  const ariaProps = ariaLabel
    ? { role: "img", "aria-label": ariaLabel }
    : { "aria-hidden": true }

  return (
    <IconComp
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      {...ariaProps}
      {...rest}
    />
  )
}
