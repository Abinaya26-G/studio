
'use client';

import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

const streakReminderMessages = [
  {
    title: 'Psst! Your streak is waiting! 👀',
    description: "Don't let your streak flame out! 🔥 Come back to keep it alive. We miss you! 😢",
  },
   {
    title: 'A Wild Streak Appears!  Pokeball, Go!',
    description: 'Catch your daily visit to keep your streak! Gotta catch \'em all! 🔴⚪',
  },
  {
    title: 'Your Streak is Calling... 📞',
    description: '...and it says it misses you! Visit daily to keep the connection strong.',
  },
];

export function MotivationalToaster() {
  const { toast } = useToast();

  useEffect(() => {
    const showMotivationalToast = () => {
      const randomMessage =
        streakReminderMessages[
          Math.floor(Math.random() * streakReminderMessages.length)
        ];
      toast(randomMessage);
    };

    // Show a toast every 4 hours
    const intervalId = setInterval(showMotivationalToast, 4 * 60 * 60 * 1000);

    // Clean up the interval on component unmount
    return () => clearInterval(intervalId);
  }, [toast]);

  return null; // This component doesn't render anything visible
}
