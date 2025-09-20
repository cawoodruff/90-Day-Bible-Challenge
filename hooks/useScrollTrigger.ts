'use client';

import { useEffect, useRef, useState } from 'react';

interface UseScrollTriggerOptions {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
}

export const useScrollTrigger = (options: UseScrollTriggerOptions = {}) => {
  const { threshold = 0.1, rootMargin = '0px', once = true } = options;
  const [isVisible, setIsVisible] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);
  const elementRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isIntersecting = entry.isIntersecting;
        
        if (isIntersecting && (!once || !hasTriggered)) {
          setIsVisible(true);
          setHasTriggered(true);
        } else if (!once && !isIntersecting) {
          setIsVisible(false);
        }
      },
      {
        threshold,
        rootMargin,
      }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [threshold, rootMargin, once, hasTriggered]);

  return { elementRef, isVisible, hasTriggered };
};

export const useStaggeredScrollTrigger = (itemCount: number, options: UseScrollTriggerOptions = {}) => {
  const [visibleItems, setVisibleItems] = useState(new Set<number>());
  const itemRefs = useRef<(HTMLElement | null)[]>(new Array(itemCount).fill(null));

  useEffect(() => {
    const observers = itemRefs.current.map((element, index) => {
      if (!element) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleItems(prev => new Set([...prev, index]));
            if (options.once) {
              observer?.unobserve(element);
            }
          } else if (!options.once) {
            setVisibleItems(prev => {
              const next = new Set(prev);
              next.delete(index);
              return next;
            });
          }
        },
        {
          threshold: options.threshold || 0.1,
          rootMargin: options.rootMargin || '0px',
        }
      );

      observer.observe(element);
      return observer;
    });

    return () => {
      observers.forEach((observer, index) => {
        const element = itemRefs.current[index];
        if (observer && element) {
          observer.unobserve(element);
        }
      });
    };
  }, [itemCount, options.threshold, options.rootMargin, options.once]);

  const setItemRef = (index: number) => (el: HTMLElement | null) => {
    itemRefs.current[index] = el;
  };

  return { visibleItems, setItemRef };
};