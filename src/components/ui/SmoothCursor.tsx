'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * A soft circle that follows the mouse.
 * The normal mouse pointer stays visible, so visitors always have a pointer
 * even when this animation is slow, switched off or not loaded.
 */
export const SmoothCursor = () => {
  const [isTouchDevice, setIsTouchDevice] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  // Mouse position
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // The circle follows the mouse a little slower
  const lensSpringConfig = { damping: 30, stiffness: 200, mass: 0.6 };
  const lensX = useSpring(mouseX, lensSpringConfig);
  const lensY = useSpring(mouseY, lensSpringConfig);

  useEffect(() => {
    // Touch & Accessibility Check
    if (!('ontouchstart' in window) && navigator.maxTouchPoints === 0) {
      setIsTouchDevice(false);
    }
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduceMotion(mediaQuery.matches);
    const handleMotionChange = (e: MediaQueryListEvent) => setReduceMotion(e.matches);
    mediaQuery.addEventListener('change', handleMotionChange);

    // Track Mouse Coordinates
    const moveCursor = (e: MouseEvent) => {
      setIsVisible(true);
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Target interactive elements for the Lens magnify effect
      const isInteractive = target.closest('h1, h2, h3, h4, h5, h6, p, span, a, button, label, li, input');
      setIsHovering(!!isInteractive);
    };

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseover', handleMouseOver);
      mediaQuery.removeEventListener('change', handleMotionChange);
    };
  }, [mouseX, mouseY]);

  if (isTouchDevice || reduceMotion) return null;

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[9998] rounded-full border border-blue-600/30 flex items-center justify-center will-change-transform"
      style={{
        x: lensX,
        y: lensY,
        translateX: '-50%',
        translateY: '-50%',
        opacity: isVisible ? 1 : 0,
        backdropFilter: isHovering 
          ? 'saturate(150%) contrast(120%) brightness(105%)' 
          : 'blur(2px)',
        WebkitBackdropFilter: isHovering 
          ? 'saturate(150%) contrast(120%) brightness(105%)' 
          : 'blur(2px)',
      }}
      animate={{
        width: isHovering ? 90 : 36,
        height: isHovering ? 90 : 36,
        backgroundColor: isHovering ? 'rgba(37, 99, 235, 0.04)' : 'rgba(37, 99, 235, 0.08)',
      }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
    />
  );
};