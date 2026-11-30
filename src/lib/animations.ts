import { Variants, Transition, TargetAndTransition } from "framer-motion";

// ============================================================================
// SPRING & EASING PRESETS
// ============================================================================

export const springGentle: Transition = {
  type: "spring",
  stiffness: 220,
  damping: 24,
  mass: 1,
};

export const springResponsive: Transition = {
  type: "spring",
  stiffness: 380,
  damping: 26,
};

export const springBouncy: Transition = {
  type: "spring",
  stiffness: 450,
  damping: 18,
};

export const transitionSmooth: Transition = {
  duration: 0.45,
  ease: [0.22, 1, 0.36, 1], // Custom cubic-bezier for luxury feel
};

// ============================================================================
// ENTRANCE & STAGGER VARIANTS
// ============================================================================

export const fadeInUpVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: transitionSmooth,
  },
};

export const fadeInVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

export const staggerChildrenSlow: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.15,
    },
  },
};

// ============================================================================
// GLASS CARD & INTERACTION VARIANTS
// ============================================================================

export const glassCardHoverVariants: Variants = {
  initial: {
    y: 0,
    scale: 1,
  },
  hover: {
    y: -5,
    scale: 1.012,
    transition: springResponsive,
  },
  tap: {
    scale: 0.985,
    transition: { duration: 0.1 },
  },
};

// Micro-interaction for buttons (tactile feedback)
export const buttonInteractionVariants: Variants = {
  initial: { scale: 1 },
  hover: {
    scale: 1.025,
    transition: springResponsive,
  },
  tap: {
    scale: 0.965,
    transition: { duration: 0.1 },
  },
};

// Micro-interaction for icons / toggles (heart, bookmark, star)
export const iconPopVariants: Variants = {
  initial: { scale: 1 },
  hover: { scale: 1.15, transition: springBouncy },
  tap: { scale: 0.85 },
  active: {
    scale: [1, 1.35, 1],
    transition: { duration: 0.35, ease: "easeOut" },
  },
};

// ============================================================================
// SCROLL REVEAL VARIANTS
// ============================================================================

export const scrollRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// ============================================================================
// FLOATING & AMBIENT ANIMATION GENERATORS
// ============================================================================

export const createFloatingAnimation = (
  distance: number = 6,
  duration: number = 5,
  delay: number = 0
): TargetAndTransition => ({
  y: [-distance, distance, -distance],
  transition: {
    duration,
    repeat: Infinity,
    repeatType: "mirror",
    ease: "easeInOut",
    delay,
  },
});

export const createPulseGlowAnimation = (duration: number = 4): TargetAndTransition => ({
  opacity: [0.65, 0.95, 0.65],
  scale: [0.98, 1.02, 0.98],
  transition: {
    duration,
    repeat: Infinity,
    ease: "easeInOut",
  },
});
