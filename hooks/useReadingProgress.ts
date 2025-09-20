'use client';

import { useState, useEffect, useMemo } from 'react';
import { readingSchedule } from '@/lib/data';

const STORAGE_KEY = 'bibleReadingProgress';

export const useReadingProgress = () => {
  const [completedDays, setCompletedDays] = useState<Set<number>>(new Set());
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const storedProgress = localStorage.getItem(STORAGE_KEY);
      if (storedProgress) {
        setCompletedDays(new Set(JSON.parse(storedProgress)));
      }
    } catch (error) {
      console.error("Failed to load progress from localStorage", error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(completedDays)));
      } catch (error) {
        console.error("Failed to save progress to localStorage", error);
      }
    }
  }, [completedDays, isLoaded]);

  const toggleDay = (day: number) => {
    setCompletedDays(prev => {
      const newSet = new Set(prev);
      if (newSet.has(day)) {
        newSet.delete(day);
      } else {
        newSet.add(day);
      }
      return newSet;
    });
  };

  const stats = useMemo(() => {
    const totalDays = readingSchedule.length;
    const completedCount = completedDays.size;
    const remainingCount = totalDays - completedCount;
    const percentageComplete = totalDays > 0 ? Math.round((completedCount / totalDays) * 100) : 0;

    return {
      completedCount,
      remainingCount,
      percentageComplete,
      totalDays,
    };
  }, [completedDays]);

  return {
    completedDays,
    toggleDay,
    stats,
    isLoaded,
  };
};