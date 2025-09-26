'use client';

import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

const motivationalMessages = [
  {
    title: 'Keep Going! ✨',
    description: 'Every step you take brings you closer to your goal. You can do it!',
  },
  {
    title: 'Dream Big! 🚀',
    description: 'Your ambition is your power. Keep chasing those dreams!',
  },
  {
    title: 'You Got This! 💪',
    description: 'Believe in yourself and all that you are. Know that there is something inside you that is greater than any obstacle.',
  },
  {
    title: 'Stay Focused! 🎯',
    description: 'The secret of your future is hidden in your daily routine. Stay consistent!',
  },
  {
    title: 'Progress, Not Perfection! 🌱',
    description: 'Small improvements every day lead to stunning results. Keep growing!',
  },
];

export function MotivationalToaster() {
  const { toast } = useToast();

  useEffect(() => {
    const showMotivationalToast = () => {
      const randomMessage =
        motivationalMessages[
          Math.floor(Math.random() * motivationalMessages.length)
        ];
      toast(randomMessage);
    };

    // Show a toast every 4 hours
    const intervalId = setInterval(showMotivationalToast, 4 * 60 * 60 * 1000);

    // Show one on initial load as well
    showMotivationalToast();

    // Clean up the interval on component unmount
    return () => clearInterval(intervalId);
  }, [toast]);

  return null; // This component doesn't render anything visible
}
