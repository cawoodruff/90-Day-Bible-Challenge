'use client';

import { useMultiLayerParallax } from '@/hooks/useParallax';
import { motion } from 'framer-motion';

interface ParallaxBackgroundProps {
  children: React.ReactNode;
}

export default function ParallaxBackground({ children }: ParallaxBackgroundProps) {
  // Different speeds for different layers - slower = further back
  const [layer1, layer2, layer3] = useMultiLayerParallax([0.1, 0.3, 0.5]);

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Base gradient layer - slowest */}
      <motion.div
        className="fixed inset-0 -z-50"
        style={{
          transform: `translateY(${layer1}px)`,
          background: 'linear-gradient(135deg, #F5F3FF 0%, #E9D5FF 50%, #C4B5FD 100%)',
        }}
      />
      
      {/* Mid gradient layer */}
      <motion.div
        className="fixed inset-0 -z-40 opacity-60"
        style={{
          transform: `translateY(${layer2}px)`,
          background: 'linear-gradient(45deg, transparent 0%, rgba(139, 92, 246, 0.1) 50%, transparent 100%)',
        }}
      />
      
      {/* Top gradient layer - fastest */}
      <motion.div
        className="fixed inset-0 -z-30 opacity-40"
        style={{
          transform: `translateY(${layer3}px)`,
          background: 'radial-gradient(circle at 30% 70%, rgba(139, 92, 246, 0.2) 0%, transparent 50%)',
        }}
      />
      
      {/* Animated light rays */}
      <div className="fixed inset-0 -z-20 opacity-30">
        <motion.div
          className="absolute top-0 left-1/4 w-1 bg-gradient-to-b from-primary/40 via-transparent to-transparent"
          style={{ height: '200vh', transform: `translateY(${layer2}px) rotate(15deg)` }}
          animate={{
            opacity: [0.3, 0.6, 0.3],
            scaleX: [1, 1.5, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute top-0 right-1/3 w-1 bg-gradient-to-b from-secondary/40 via-transparent to-transparent"
          style={{ height: '200vh', transform: `translateY(${layer3}px) rotate(-20deg)` }}
          animate={{
            opacity: [0.2, 0.5, 0.2],
            scaleX: [1, 2, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}