'use client';

import { useReadingProgress } from '@/hooks/useReadingProgress';
import Header from '@/components/Header';
import StatsDashboard from '@/components/StatsDashboard';
import ReadingList from '@/components/ReadingList';
import Footer from '@/components/Footer';
import ParallaxBackground from '@/components/ParallaxBackground';
import FloatingSymbols from '@/components/FloatingSymbols';
import AnimatedReveal from '@/components/AnimatedReveal';
import { motion } from 'framer-motion';

export default function Home() {
  const { completedDays, toggleDay, stats, isLoaded } = useReadingProgress();

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-primary font-bold text-xl">Loading Your Progress...</div>
      </div>
    );
  }

  return (
    <ParallaxBackground>
      <FloatingSymbols />
      <div className="flex flex-col min-h-screen relative">
        <AnimatedReveal direction="down" duration={0.8}>
          <Header progress={stats.percentageComplete} />
        </AnimatedReveal>
        
        <main className="flex-grow relative z-10">
          <AnimatedReveal 
            direction="scale" 
            delay={0.3} 
            duration={0.8}
            className="relative"
          >
            <StatsDashboard
              completed={stats.completedCount}
              remaining={stats.remainingCount}
              percentage={stats.percentageComplete}
            />
          </AnimatedReveal>
          
          {/* Reading List with enhanced animations */}
          <div className="relative">
            <ReadingList completedDays={completedDays} toggleDay={toggleDay} />
          </div>
        </main>
        
        <AnimatedReveal direction="up" delay={0.5} duration={0.8}>
          <Footer isComplete={stats.percentageComplete === 100} />
        </AnimatedReveal>
      </div>
    </ParallaxBackground>
  );
}