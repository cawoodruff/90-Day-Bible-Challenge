'use client';

import { motion } from 'framer-motion';
import { Progress } from '@/components/ui/progress';
import { BookOpen } from 'lucide-react';

interface HeaderProps {
  progress: number;
}

export default function Header({ progress }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-sm shadow-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <BookOpen className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold text-text-primary tracking-tight">
              90-Day Bible Challenge
            </h1>
          </div>
        </div>
        <div className="mt-4">
          <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 0.5 }}>
            <Progress value={progress} className="w-full h-2" />
          </motion.div>
          <p className="text-right text-sm text-text-secondary mt-1">{progress}% Complete</p>
        </div>
      </div>
    </header>
  );
}