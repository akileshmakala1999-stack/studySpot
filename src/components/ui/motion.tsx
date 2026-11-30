"use client";

import React from "react";
import { motion, useReducedMotion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  fadeInUpVariants,
  fadeInVariants,
  staggerContainerVariants,
  scrollRevealVariants,
  createFloatingAnimation,
  springResponsive,
} from "@/lib/animations";

// ============================================================================
// 1. MOTION CARD
// ============================================================================

export interface MotionCardProps extends HTMLMotionProps<"div"> {
  intensity?: "light" | "medium" | "strong";
  interactive?: boolean;
  glow?: "bronze" | "sage" | "none";
}

export const MotionCard = React.forwardRef<HTMLDivElement, MotionCardProps>(
  (
    {
      className,
      intensity = "medium",
      interactive = true,
      glow = "bronze",
      children,
      ...props
    },
    ref
  ) => {
    const shouldReduceMotion = useReducedMotion();

    const intensityClass = {
      light: "glass-light",
      medium: "glass-medium",
      strong: "glass-strong",
    }[intensity];

    const glowClass = {
      bronze: "hover:border-[#C8A07E]/40 hover:shadow-[0_8px_32px_-4px_rgba(200,160,126,0.25)]",
      sage: "hover:border-[#6C8B7F]/40 hover:shadow-[0_8px_32px_-4px_rgba(108,139,127,0.25)]",
      none: "hover:border-white/20",
    }[glow];

    return (
      <motion.div
        ref={ref}
        className={cn(
          "rounded-2xl border text-[#EFECE6] p-6 relative overflow-hidden transition-colors duration-300",
          intensityClass,
          interactive && cn("cursor-pointer", glowClass),
          className
        )}
        whileHover={
          interactive && !shouldReduceMotion
            ? {
                y: -5,
                scale: 1.012,
                transition: springResponsive,
              }
            : undefined
        }
        whileTap={
          interactive && !shouldReduceMotion
            ? {
                scale: 0.985,
                transition: { duration: 0.1 },
              }
            : undefined
        }
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);
MotionCard.displayName = "MotionCard";

// ============================================================================
// 2. MOTION BUTTON
// ============================================================================

export interface MotionButtonProps extends HTMLMotionProps<"button"> {
  variant?: "bronze" | "glass" | "ghost" | "sage" | "outline";
  size?: "default" | "sm" | "lg" | "icon";
}

export const MotionButton = React.forwardRef<HTMLButtonElement, MotionButtonProps>(
  (
    {
      className,
      variant = "bronze",
      size = "default",
      children,
      ...props
    },
    ref
  ) => {
    const shouldReduceMotion = useReducedMotion();

    const variantClasses = {
      bronze: "btn-bronze text-[#0B0F0E]",
      glass: "btn-glass",
      ghost: "btn-ghost",
      sage: "bg-[rgba(108,139,127,0.2)] border border-[rgba(108,139,127,0.4)] text-[#82A195] hover:bg-[rgba(108,139,127,0.3)] hover:text-white",
      outline: "border border-white/10 bg-transparent text-[#EFECE6] hover:bg-white/5",
    }[variant];

    const sizeClasses = {
      default: "h-11 px-5 py-2.5 text-sm rounded-xl font-medium",
      sm: "h-9 rounded-lg px-3.5 text-xs font-medium",
      lg: "h-13 rounded-2xl px-7 text-base font-semibold",
      icon: "h-10 w-10 rounded-xl",
    }[size];

    return (
      <motion.button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors select-none cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/20 disabled:pointer-events-none disabled:opacity-50",
          variantClasses,
          sizeClasses,
          className
        )}
        whileHover={
          !shouldReduceMotion
            ? {
                scale: 1.025,
                transition: springResponsive,
              }
            : undefined
        }
        whileTap={
          !shouldReduceMotion
            ? {
                scale: 0.965,
                transition: { duration: 0.1 },
              }
            : undefined
        }
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);
MotionButton.displayName = "MotionButton";

// ============================================================================
// 3. FLOATING CONTAINER
// ============================================================================

export interface MotionFloatingProps extends HTMLMotionProps<"div"> {
  distance?: number;
  duration?: number;
  delay?: number;
}

export function MotionFloating({
  distance = 6,
  duration = 5,
  delay = 0,
  className,
  children,
  ...props
}: MotionFloatingProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={className} {...(props as any)}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      animate={createFloatingAnimation(distance, duration, delay)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

// ============================================================================
// 4. SCROLL REVEAL CONTAINER
// ============================================================================

export interface MotionRevealProps extends HTMLMotionProps<"div"> {
  delay?: number;
}

export function MotionReveal({
  delay = 0,
  className,
  children,
  ...props
}: MotionRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={className} {...(props as any)}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      variants={scrollRevealVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

// ============================================================================
// 5. STAGGER ENTRANCE CONTAINERS
// ============================================================================

export function MotionStagger({
  className,
  children,
  ...props
}: HTMLMotionProps<"div">) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={className} {...(props as any)}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      variants={staggerContainerVariants}
      initial="hidden"
      animate="visible"
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function MotionItem({
  className,
  children,
  ...props
}: HTMLMotionProps<"div">) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={className} {...(props as any)}>
        {children}
      </div>
    );
  }

  return (
    <motion.div className={className} variants={fadeInUpVariants} {...props}>
      {children}
    </motion.div>
  );
}

export function MotionFadeIn({
  className,
  delay = 0,
  children,
  ...props
}: HTMLMotionProps<"div"> & { delay?: number }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={className} {...(props as any)}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      variants={fadeInVariants}
      initial="hidden"
      animate="visible"
      transition={{ delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
