'use client';

import { useScrollTrigger } from '@/hooks/useScrollTrigger';
import { motion } from 'framer-motion';
import { ReactNode } from 'react';

type AnimationDirection = 'left' | 'right' | 'up' | 'down' | 'fade' | 'scale' | 'rotate';

interface AnimatedRevealProps {
  children: ReactNode;
  direction?: AnimationDirection;
  delay?: number;
  duration?: number;
  distance?: number;
  className?: string;
  once?: boolean;
}

const getAnimationVariants = (direction: AnimationDirection, distance: number) => {
  const baseVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  switch (direction) {
    case 'left':
      return {
        hidden: { opacity: 0, x: -distance },
        visible: { opacity: 1, x: 0 },
      };
    case 'right':
      return {
        hidden: { opacity: 0, x: distance },
        visible: { opacity: 1, x: 0 },
      };
    case 'up':
      return {
        hidden: { opacity: 0, y: distance },
        visible: { opacity: 1, y: 0 },
      };
    case 'down':
      return {
        hidden: { opacity: 0, y: -distance },
        visible: { opacity: 1, y: 0 },
      };
    case 'scale':
      return {
        hidden: { opacity: 0, scale: 0.8 },
        visible: { opacity: 1, scale: 1 },
      };
    case 'rotate':
      return {
        hidden: { opacity: 0, rotate: -10, scale: 0.9 },
        visible: { opacity: 1, rotate: 0, scale: 1 },
      };
    case 'fade':
    default:
      return baseVariants;
  }
};

export default function AnimatedReveal({
  children,
  direction = 'fade',
  delay = 0,
  duration = 0.6,
  distance = 50,
  className = '',
  once = true,
}: AnimatedRevealProps) {
  const { elementRef, isVisible } = useScrollTrigger({
    threshold: 0.1,
    rootMargin: '-50px',
    once,
  });

  const variants = getAnimationVariants(direction, distance);

  return (
    <motion.div
      ref={elementRef}
      className={className}
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
      variants={variants}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94], // Custom easing for smooth feel
      }}
    >
      {children}
    </motion.div>
  );
}

// Helper component for staggered reveals
interface StaggeredRevealProps {
  children: ReactNode[];
  direction?: AnimationDirection;
  staggerDelay?: number;
  className?: string;
}

export function StaggeredReveal({
  children,
  direction = 'up',
  staggerDelay = 0.1,
  className = '',
}: StaggeredRevealProps) {
  return (
    <div className={className}>
      {children.map((child, index) => (
        <AnimatedReveal
          key={index}
          direction={direction}
          delay={index * staggerDelay}
        >
          {child}
        </AnimatedReveal>
      ))}
    </div>
  );
}