'use client';

// Debounce function for scroll events
export const debounce = <T extends (...args: any[]) => void>(
  func: T,
  wait: number,
  immediate?: boolean
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout | null = null;

  return (...args: Parameters<T>) => {
    const callNow = immediate && !timeout;

    const later = () => {
      timeout = null;
      if (!immediate) func(...args);
    };

    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(later, wait);

    if (callNow) func(...args);
  };
};

// Throttle function for high-frequency events
export const throttle = <T extends (...args: any[]) => void>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle = false;

  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
};

// Check if the user prefers reduced motion
export const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

// Optimize animations based on device capabilities
export const getOptimizedAnimationConfig = () => {
  if (typeof window === 'undefined') {
    return {
      duration: 0.6,
      ease: 'easeOut',
      staggerDelay: 0.1,
    };
  }

  const isSlowDevice = 
    // @ts-ignore
    navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4;
  
  const isLowPowerMode = 
    // @ts-ignore
    navigator.getBattery && 
    // @ts-ignore
    navigator.getBattery().then((battery: any) => battery.charging === false && battery.level < 0.2);

  const shouldReduceAnimations = prefersReducedMotion() || isSlowDevice;

  return {
    duration: shouldReduceAnimations ? 0.3 : 0.6,
    ease: shouldReduceAnimations ? 'linear' : 'easeOut',
    staggerDelay: shouldReduceAnimations ? 0.05 : 0.1,
    enableParallax: !shouldReduceAnimations,
    enableParticles: !shouldReduceAnimations && !isLowPowerMode,
  };
};

// Intersection Observer with performance optimizations
export const createOptimizedIntersectionObserver = (
  callback: IntersectionObserverCallback,
  options: IntersectionObserverInit = {}
): IntersectionObserver | null => {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return null;
  }

  const defaultOptions: IntersectionObserverInit = {
    threshold: 0.1,
    rootMargin: '50px',
    ...options,
  };

  return new IntersectionObserver(callback, defaultOptions);
};

// RAF-based scroll optimization
export const useRAFScroll = (callback: (scrollY: number) => void) => {
  let ticking = false;

  const update = () => {
    callback(window.pageYOffset);
    ticking = false;
  };

  const requestTick = () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  };

  return requestTick;
};

// Memory cleanup for animations
export const cleanupAnimations = (elements: Element[]) => {
  elements.forEach(element => {
    // Remove any CSS transforms or transitions
    if (element instanceof HTMLElement) {
      element.style.transform = '';
      element.style.transition = '';
      element.style.animation = '';
    }
  });
};

// Check if device supports hardware acceleration
export const supportsHardwareAcceleration = (): boolean => {
  if (typeof window === 'undefined') return false;

  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
  
  return !!gl;
};

// Adaptive animation quality based on performance
export const getAdaptiveQuality = (): 'high' | 'medium' | 'low' => {
  if (typeof window === 'undefined') return 'medium';

  const supportsWebGL = supportsHardwareAcceleration();
  // @ts-ignore
  const deviceMemory = navigator.deviceMemory || 4;
  // @ts-ignore
  const connectionSpeed = navigator.connection?.effectiveType || '4g';

  if (!supportsWebGL || deviceMemory < 2 || connectionSpeed === 'slow-2g' || connectionSpeed === '2g') {
    return 'low';
  }

  if (deviceMemory < 4 || connectionSpeed === '3g') {
    return 'medium';
  }

  return 'high';
};