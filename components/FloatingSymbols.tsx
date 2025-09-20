'use client';

import { useParallax } from '@/hooks/useParallax';
import { motion } from 'framer-motion';
import { Book, Cross, Heart, Star } from 'lucide-react';
import { getAdaptiveQuality, prefersReducedMotion } from '@/utils/performanceOptimizations';

export default function FloatingSymbols() {
  const quality = getAdaptiveQuality();
  const shouldReduceMotion = prefersReducedMotion();
  
  // Reduce or disable parallax based on performance and preferences
  const offset1 = useParallax(shouldReduceMotion ? 0 : 0.2);
  const offset2 = useParallax(shouldReduceMotion ? 0 : 0.4);
  const offset3 = useParallax(shouldReduceMotion ? 0 : 0.6);
  const offset4 = useParallax(shouldReduceMotion ? 0 : 0.3);
  
  // Adjust symbol count based on performance
  const getSymbolCount = () => {
    if (quality === 'low' || shouldReduceMotion) return 2;
    if (quality === 'medium') return 4;
    return 6; // high quality
  };
  
  const getParticleCount = () => {
    if (quality === 'low' || shouldReduceMotion) return 0;
    if (quality === 'medium') return 8;
    return 15; // high quality
  };

  const symbols = [
    {
      Icon: Cross,
      className: 'text-primary/20',
      size: 24,
      initialX: '10%',
      initialY: '20%',
      offset: offset1,
      duration: 8,
    },
    {
      Icon: Book,
      className: 'text-secondary/25',
      size: 28,
      initialX: '85%',
      initialY: '15%',
      offset: offset2,
      duration: 12,
    },
    {
      Icon: Heart,
      className: 'text-primary/15',
      size: 20,
      initialX: '20%',
      initialY: '70%',
      offset: offset3,
      duration: 10,
    },
    {
      Icon: Star,
      className: 'text-secondary/20',
      size: 22,
      initialX: '75%',
      initialY: '60%',
      offset: offset4,
      duration: 15,
    },
    {
      Icon: Cross,
      className: 'text-primary/10',
      size: 32,
      initialX: '50%',
      initialY: '40%',
      offset: offset1,
      duration: 20,
    },
    {
      Icon: Book,
      className: 'text-secondary/15',
      size: 18,
      initialX: '90%',
      initialY: '80%',
      offset: offset2,
      duration: 14,
    },
  ];

  const symbolsToShow = symbols.slice(0, getSymbolCount());
  const particleCount = getParticleCount();

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
      {symbolsToShow.map((symbol, index) => (
        <motion.div
          key={index}
          className="absolute"
          style={{
            left: symbol.initialX,
            top: symbol.initialY,
            transform: `translateY(${symbol.offset}px)`,
            willChange: shouldReduceMotion ? 'auto' : 'transform',
          }}
          animate={shouldReduceMotion ? {} : {
            rotate: [0, 360],
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={shouldReduceMotion ? {} : {
            duration: symbol.duration,
            repeat: Infinity,
            ease: "linear",
            delay: index * 2,
          }}
        >
          <symbol.Icon 
            size={symbol.size} 
            className={symbol.className}
          />
        </motion.div>
      ))}
      
      {/* Particle effects - only show if performance allows */}
      {particleCount > 0 && Array.from({ length: particleCount }).map((_, index) => (
        <motion.div
          key={`particle-${index}`}
          className="absolute w-1 h-1 bg-primary/20 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            willChange: 'transform, opacity',
          }}
          animate={{
            y: [-20, -100],
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            ease: "easeOut",
            delay: Math.random() * 5,
          }}
        />
      ))}
    </div>
  );
}