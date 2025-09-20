'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Book, Target } from 'lucide-react';
import { motion } from 'framer-motion';

interface StatsDashboardProps {
  completed: number;
  remaining: number;
  percentage: number;
}

const StatCard = ({ icon, title, value, color }: { icon: React.ReactNode; title: string; value: string | number; color: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
  >
    <Card className="bg-white shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-text-secondary">{title}</CardTitle>
        <div className={color}>{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-text-primary">{value}</div>
      </CardContent>
    </Card>
  </motion.div>
);

export default function StatsDashboard({ completed, remaining, percentage }: StatsDashboardProps) {
  return (
    <div className="py-8 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="grid gap-4 md:grid-cols-3">
          <StatCard
            icon={<CheckCircle className="h-5 w-5" />}
            title="Days Completed"
            value={completed}
            color="text-success"
          />
          <StatCard
            icon={<Book className="h-5 w-5" />}
            title="Days Remaining"
            value={remaining}
            color="text-rest"
          />
          <StatCard
            icon={<Target className="h-5 w-5" />}
            title="Progress"
            value={`${percentage}%`}
            color="text-primary"
          />
        </div>
      </div>
    </div>
  );
}