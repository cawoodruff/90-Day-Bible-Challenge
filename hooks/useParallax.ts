'use client';

import { useEffect, useState, useCallback } from 'react';
import { throttle, prefersReducedMotion } from '@/utils/performanceOptimizations';

export const useParallax = (speed: number = 0.5) => {
  const [offset, setOffset] = useState(0);

  const handleScroll = useCallback(
    throttle(() => {
      // Skip parallax if user prefers reduced motion
      if (prefersReducedMotion()) {
        setOffset(0);
        return;
      }
      
      const scrolled = window.pageYOffset;
      setOffset(scrolled * speed);
    }, 16), // ~60fps throttling
    [speed]
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return offset;
};

export const useMultiLayerParallax = (layers: number[]) => {
  const [offsets, setOffsets] = useState<number[]>(new Array(layers.length).fill(0));

  const handleScroll = useCallback(
    throttle(() => {
      // Skip parallax if user prefers reduced motion
      if (prefersReducedMotion()) {
        setOffsets(new Array(layers.length).fill(0));
        return;
      }
      
      const scrolled = window.pageYOffset;
      const newOffsets = layers.map(speed => scrolled * speed);
      setOffsets(newOffsets);
    }, 16), // ~60fps throttling
    [layers]
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return offsets;
};
