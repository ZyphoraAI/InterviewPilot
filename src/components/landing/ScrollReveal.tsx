import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion
} from 'motion/react';

interface ScrollSectionRevealProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  intensity?: 'subtle' | 'medium' | 'strong';
}

/**
 * Wraps a landing page section and orchestrates its entrance, centering, and exit
 * based on continuous scroll progress relative to viewport height.
 */
export const ScrollSectionReveal: React.FC<ScrollSectionRevealProps> = ({
  children,
  className = '',
  id,
  intensity = 'medium'
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  // Smooth out scroll values slightly for fluid responsiveness
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001
  });

  // Determine movement ranges based on intensity
  const yOffset = intensity === 'subtle' ? 24 : intensity === 'strong' ? 50 : 36;

  // Keyframes:
  // 0.0 -> Section entering bottom of viewport
  // 0.25 - 0.75 -> Section centered and fully active
  // 1.0 -> Section exiting top of viewport
  const y = useTransform(
    smoothProgress,
    [0, 0.25, 0.75, 1],
    [yOffset, 0, 0, -yOffset * 0.75]
  );

  const opacity = useTransform(
    smoothProgress,
    [0, 0.18, 0.82, 1],
    [0.35, 1, 1, 0.4]
  );

  const scale = useTransform(
    smoothProgress,
    [0, 0.25, 0.75, 1],
    [0.985, 1, 1, 1.008]
  );

  if (shouldReduceMotion) {
    return (
      <section id={id} ref={containerRef} className={className}>
        {children}
      </section>
    );
  }

  return (
    <motion.section
      id={id}
      ref={containerRef}
      style={{
        y,
        opacity,
        scale
      }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.section>
  );
};

interface ScrollTextRevealProps {
  children: React.ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div';
}

/**
 * Editorial text reveal: Text begins slightly lower and smoothly rises into place
 * as the section enters the viewport focal zone.
 */
export const ScrollTextReveal: React.FC<ScrollTextRevealProps> = ({
  children,
  className = '',
  as = 'h2'
}) => {
  const textRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ['start end', 'center center']
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30
  });

  const y = useTransform(smoothProgress, [0, 1], ['28px', '0px']);
  const opacity = useTransform(smoothProgress, [0, 0.85], [0.2, 1]);

  if (shouldReduceMotion) {
    const Tag = as as React.ElementType;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <div ref={textRef} className="overflow-hidden">
      <motion.div
        style={{ y, opacity }}
        className={`will-change-transform ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
};

interface ScrollParallaxProps {
  children: React.ReactNode;
  speed?: 'slow' | 'normal' | 'fast';
  direction?: 'up' | 'down';
  className?: string;
}

/**
 * Parallax depth layer for background grids, accents, and floating badges.
 */
export const ScrollParallax: React.FC<ScrollParallaxProps> = ({
  children,
  speed = 'slow',
  direction = 'up',
  className = ''
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start']
  });

  const factor = speed === 'slow' ? 20 : speed === 'fast' ? 50 : 35;
  const multiplier = direction === 'down' ? -1 : 1;

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`${factor * multiplier}px`, `${-factor * multiplier}px`]
  );

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div ref={ref} style={{ y }} className={`will-change-transform ${className}`}>
      {children}
    </motion.div>
  );
};
