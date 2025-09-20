'use client';

import { readingSchedule } from '@/lib/data';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import AnimatedReveal from '@/components/AnimatedReveal';
import { useStaggeredScrollTrigger } from '@/hooks/useScrollTrigger';

interface ReadingListProps {
  completedDays: Set<number>;
  toggleDay: (day: number) => void;
}

const isRestDay = (day: number) => day === 30 || day === 60 || day === 90;

export default function ReadingList({ completedDays, toggleDay }: ReadingListProps) {
  const { visibleItems, setItemRef } = useStaggeredScrollTrigger(readingSchedule.length, {
    threshold: 0.1,
    rootMargin: '-20px',
    once: true,
  });

  // Define different animation directions for variety
  const getAnimationDirection = (index: number) => {
    const directions = ['left', 'right', 'up', 'down', 'scale', 'rotate'] as const;
    return directions[index % directions.length];
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-3">
        {readingSchedule.map((item, index) => {
          const isVisible = visibleItems.has(index);
          const direction = getAnimationDirection(index);
          
          return (
            <AnimatedReveal
              key={item.day}
              direction={direction}
              delay={index * 0.05}
              duration={0.6}
              distance={60}
              once={true}
            >
              <div
                ref={setItemRef(index)}
                className={cn(
                  'flex items-center p-4 rounded-lg transition-all duration-300 transform-gpu',
                  'hover:shadow-lg hover:-translate-y-1',
                  completedDays.has(item.day)
                    ? 'bg-success/20 text-text-secondary shadow-success/10'
                    : 'bg-white shadow-sm hover:shadow-md',
                  isRestDay(item.day) && !completedDays.has(item.day) && 'bg-rest/20',
                  isRestDay(item.day) && completedDays.has(item.day) && 'bg-rest/40',
                  isVisible && 'animate-pulse-glow'
                )}
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                >
                  <Checkbox
                    id={`day-${item.day}`}
                    checked={completedDays.has(item.day)}
                    onCheckedChange={() => toggleDay(item.day)}
                    className="mr-4 h-6 w-6"
                  />
                </motion.div>
                <label
                  htmlFor={`day-${item.day}`}
                  className={cn(
                    'flex-1 cursor-pointer transition-all duration-300',
                    completedDays.has(item.day) && 'line-through opacity-70'
                  )}
                >
                  <div className="flex justify-between items-center">
                    <motion.span 
                      className="font-bold text-primary"
                      whileHover={{ scale: 1.02, color: '#7C3AED' }}
                      transition={{ duration: 0.2 }}
                    >
                      Day {item.day}
                    </motion.span>
                    <span className="text-sm text-text-primary text-right">{item.label}</span>
                  </div>
                </label>
              </div>
            </AnimatedReveal>
          );
        })}
      </div>
    </div>
  );
}
