// Reusable Framer Motion variants
export const fadeInUp = (delay = 0, distance = 24) => ({
  hidden: { opacity: 0, y: distance },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay } },
  exit: { opacity: 0, y: -distance / 2, transition: { duration: 0.4, ease: [0.4, 0, 1, 1] } },
})

export const fadeIn = (delay = 0) => ({
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay } },
  exit: { opacity: 0, transition: { duration: 0.3 } },
})

export const scaleIn = (delay = 0, from = 0.95) => ({
  hidden: { opacity: 0, scale: from },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay } },
  exit: { opacity: 0, scale: from, transition: { duration: 0.35 } },
})

export const staggerContainer = (stagger = 0.08, delayChildren = 0.05) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren } },
})

export const itemUp = (i = 0) => fadeInUp(i * 0.05, 20)

