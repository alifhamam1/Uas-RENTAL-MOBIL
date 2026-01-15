import React from "react";
import {
  motion,
  useAnimation,
  useInView,
  useReducedMotion,
} from "framer-motion";

const EASE_IN_OUT = [0.22, 1, 0.36, 1];
const EASE_EXIT = [0.4, 0, 0.2, 1];

const buildSlide = ({ axis = "y", from = 120, exitTo, delay = 0 }) => {
  const hiddenValue = axis === "x" ? { x: from } : { y: from };
  const exitValue = axis === "x"
    ? { x: typeof exitTo === "number" ? exitTo : from * -0.6 }
    : { y: typeof exitTo === "number" ? exitTo : from * -0.6 };

  return {
    hidden: { opacity: 0, ...hiddenValue, filter: "blur(14px)" },
    enter: {
      opacity: 1,
      x: 0,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: EASE_IN_OUT, delay },
    },
    exit: {
      opacity: 0,
      ...exitValue,
      filter: "blur(10px)",
      transition: { duration: 0.6, ease: EASE_EXIT },
    },
  };
};

const animationPresets = {
  "slide-up": (delay = 0) => buildSlide({ axis: "y", from: 140, exitTo: -90, delay }),
  "slide-down": (delay = 0) => buildSlide({ axis: "y", from: -140, exitTo: 90, delay }),
  "slide-left": (delay = 0) => buildSlide({ axis: "x", from: 140, exitTo: -90, delay }),
  "slide-right": (delay = 0) => buildSlide({ axis: "x", from: -140, exitTo: 90, delay }),
  "zoom-in": (delay = 0) => ({
    hidden: {
      opacity: 0,
      scale: 0.85,
      y: 40,
      filter: "blur(16px)",
    },
    enter: {
      opacity: 1,
      scale: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.9, ease: EASE_IN_OUT, delay },
    },
    exit: {
      opacity: 0,
      scale: 0.9,
      y: -30,
      filter: "blur(8px)",
      transition: { duration: 0.6, ease: EASE_EXIT },
    },
  }),
  "zoom-out": (delay = 0) => ({
    hidden: {
      opacity: 0,
      scale: 1.15,
      y: -35,
      filter: "blur(10px)",
    },
    enter: {
      opacity: 1,
      scale: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.85, ease: EASE_IN_OUT, delay },
    },
    exit: {
      opacity: 0,
      scale: 1.05,
      y: 35,
      filter: "blur(12px)",
      transition: { duration: 0.55, ease: EASE_EXIT },
    },
  }),
  "blur-in": (delay = 0) => ({
    hidden: {
      opacity: 0,
      scale: 0.98,
      y: 30,
      filter: "blur(24px)",
    },
    enter: {
      opacity: 1,
      scale: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: EASE_IN_OUT, delay },
    },
    exit: {
      opacity: 0,
      scale: 0.98,
      y: -30,
      filter: "blur(18px)",
      transition: { duration: 0.5, ease: EASE_EXIT },
    },
  }),
};

const resolvePreset = (animation, delay) => {
  const builder = animationPresets[animation] || animationPresets["slide-up"];
  return builder(delay);
};

const baseClass =
  "w-full px-2 py-4 md:px-4 md:py-6 lg:px-8 lg:py-10 relative";

const Section = ({
  children,
  className = "",
  id,
  animation = "slide-up",
  animationDelay = 0,
  viewportAmount = 0.35,
}) => {
  const sectionRef = React.useRef(null);
  const controls = useAnimation();
  const prefersReducedMotion = useReducedMotion();
  const inView = useInView(sectionRef, {
    amount: viewportAmount,
    margin: "-10% 0px",
  });

  const variants = React.useMemo(() => {
    if (prefersReducedMotion) {
      return {
        hidden: { opacity: 1 },
        enter: { opacity: 1 },
        exit: { opacity: 1 },
      };
    }
    return resolvePreset(animation, animationDelay);
  }, [animation, animationDelay, prefersReducedMotion]);

  React.useEffect(() => {
    if (prefersReducedMotion) return;
    controls.start(inView ? "enter" : "exit");
  }, [controls, inView, prefersReducedMotion]);

  return (
    <motion.section
      ref={sectionRef}
      id={id}
      initial="hidden"
      animate={prefersReducedMotion ? "enter" : controls}
      variants={variants}
      className={`${baseClass} ${className}`.trim()}
    >
      {children}
    </motion.section>
  );
};

export default Section;
