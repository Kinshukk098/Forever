"use client";

import { useState, useEffect, type ReactNode } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Heart, Gift, Plane } from 'lucide-react';

interface CountdownItemProps {
  icon: ReactNode;
  title: string;
  date: Date;
}

const CountdownItem = ({ icon, title, date }: CountdownItemProps) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const timer = setInterval(() => {
      const now = new Date();
      const difference = date.getTime() - now.getTime();

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / 1000 / 60) % 60);
        const seconds = Math.floor((difference / 1000) % 60);
        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [date]);

  if (!isClient) {
    return (
       <Card className="text-center bg-card/80 backdrop-blur-sm border-primary/10 shadow-lg w-full">
        <CardHeader>
          <CardTitle className="flex flex-col items-center gap-3 text-2xl font-headline text-secondary-foreground/90">
            {icon}
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent className="h-24"></CardContent>
      </Card>
    )
  }

  return (
    <Card className="text-center bg-card/80 backdrop-blur-sm border-primary/10 shadow-lg w-full transform transition-transform hover:scale-105 duration-300">
      <CardHeader>
        <CardTitle className="flex flex-col items-center gap-3 text-2xl font-headline text-secondary-foreground/90">
          {icon}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-4 gap-2 text-center h-24">
        <div className="flex flex-col">
          <span className="text-4xl font-bold text-primary">{timeLeft.days}</span>
          <span className="text-xs text-muted-foreground">Days</span>
        </div>
        <div className="flex flex-col">
          <span className="text-4xl font-bold text-primary">{timeLeft.hours}</span>
          <span className="text-xs text-muted-foreground">Hours</span>
        </div>
        <div className="flex flex-col">
          <span className="text-4xl font-bold text-primary">{timeLeft.minutes}</span>
          <span className="text-xs text-muted-foreground">Mins</span>
        </div>
        <div className="flex flex-col">
          <span className="text-4xl font-bold text-primary">{timeLeft.seconds}</span>
          <span className="text-xs text-muted-foreground">Secs</span>
        </div>
      </CardContent>
    </Card>
  );
};

export function Countdowns() {
  const nextAnniversary = new Date();
  nextAnniversary.setFullYear(nextAnniversary.getFullYear() + 1);
  nextAnniversary.setMonth(7, 22);

  const nextBirthday = new Date();
  nextBirthday.setFullYear(nextBirthday.getFullYear() + 1);
  nextBirthday.setMonth(2, 15);

  const nextTrip = new Date();
  nextTrip.setFullYear(nextAnniversary.getFullYear());
  nextTrip.setMonth(11, 20);

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
      <CountdownItem icon={<Heart className="w-10 h-10 text-primary" />} title="Next Anniversary" date={nextAnniversary} />
      <CountdownItem icon={<Gift className="w-10 h-10 text-primary" />} title="Her Birthday" date={nextBirthday} />
      <CountdownItem icon={<Plane className="w-10 h-10 text-primary" />} title="Our Next Trip" date={nextTrip} />
    </section>
  );
}
