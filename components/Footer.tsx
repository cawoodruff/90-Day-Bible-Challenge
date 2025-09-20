'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Award } from 'lucide-react';

interface FooterProps {
  isComplete: boolean;
}

export default function Footer({ isComplete }: FooterProps) {
  return (
    <footer className="bg-primary text-text-light py-8 mt-12">
      <div className="container mx-auto px-4 text-center">
        <AnimatePresence>
          {isComplete && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.5 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.7, type: 'spring' }}
              className="mb-4"
            >
              <div className="flex justify-center items-center space-x-2">
                <Award className="h-10 w-10 text-yellow-400" />
                <h2 className="text-3xl font-bold">Congratulations!</h2>
              </div>
              <p className="text-lg mt-2">You have completed the 90-Day Bible Reading Challenge!</p>
            </motion.div>
          )}
        </AnimatePresence>
        <p className="text-secondary">&copy; {new Date().getFullYear()} Your Journey. All Rights Reserved.</p>
        <p className="text-sm text-secondary/80 mt-2">
          "Your word is a lamp for my feet, a light on my path." - Psalm 119:105
        </p>
      </div>
    </footer>
  );
}