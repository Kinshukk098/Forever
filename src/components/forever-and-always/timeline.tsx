import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import Image from 'next/image';
import { Calendar, Heart, Martini, Plane } from 'lucide-react';

const milestones = [
  {
    date: 'April 12, 2021',
    title: 'How We Met',
    description: 'A chance encounter at a local coffee shop started our story. I still remember you were reading my favorite book.',
    image: 'https://placehold.co/600x400',
    icon: <Heart className="h-6 w-6 text-primary" />,
    aiHint: 'couple coffee shop'
  },
  {
    date: 'May 1, 2021',
    title: 'Our First Date',
    description: 'Dinner at that little Italian place downtown. We talked for hours and it felt like minutes.',
    image: 'https://placehold.co/600x400',
    icon: <Martini className="h-6 w-6 text-primary" />,
    aiHint: 'romantic dinner'
  },
  {
    date: 'August 22, 2022',
    title: 'First Trip Together',
    description: 'Exploring the mountains, getting lost on purpose, and watching the stars. It was pure magic.',
    image: 'https://placehold.co/600x400',
    icon: <Plane className="h-6 w-6 text-primary" />,
    aiHint: 'mountain couple'
  },
  {
    date: 'October 31, 2023',
    title: 'First Anniversary',
    description: 'A year of laughter, growth, and endless love. We celebrated with a picnic under our favorite tree.',
    image: 'https://placehold.co/600x400',
    icon: <Calendar className="h-6 w-6 text-primary" />,
    aiHint: 'couple picnic'
  },
];

export function Timeline() {
  return (
    <section>
      <h2 className="text-4xl md:text-5xl font-headline text-center mb-16 text-secondary-foreground/90">Our Journey</h2>
      <div className="relative">
        <div className="absolute left-4 md:left-1/2 -translate-x-1/2 h-full w-0.5 bg-accent/30" aria-hidden="true" />
        {milestones.map((milestone, index) => (
          <div key={index} className="relative pl-12 md:pl-0 md:grid md:grid-cols-2 md:gap-x-12 mb-12 last:mb-0">
            <div className={`flex items-center justify-center absolute left-4 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-card border-2 border-accent/50`}>
              {milestone.icon}
            </div>

            <div className={`${index % 2 === 0 ? 'md:col-start-2' : 'md:col-start-1 md:row-start-1 md:text-right'}`}>
              <Dialog>
                <DialogTrigger asChild>
                  <Card className="cursor-pointer transition-transform transform hover:scale-105 duration-300 shadow-lg border-primary/10">
                    <CardHeader>
                      <CardTitle className="font-headline text-2xl text-secondary-foreground/90">{milestone.title}</CardTitle>
                      <CardDescription className="text-muted-foreground">{milestone.date}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-foreground/80">{milestone.description}</p>
                    </CardContent>
                  </Card>
                </DialogTrigger>
                <DialogContent className="max-w-2xl bg-card">
                  <DialogHeader>
                    <DialogTitle className="font-headline text-3xl text-primary">{milestone.title}</DialogTitle>
                    <p className="text-sm text-muted-foreground">{milestone.date}</p>
                  </DialogHeader>
                  <div className="mt-4">
                    <Image
                      src={milestone.image}
                      alt={milestone.title}
                      width={600}
                      height={400}
                      data-ai-hint={milestone.aiHint}
                      className="rounded-lg object-cover w-full aspect-video"
                    />
                    <p className="mt-4 text-lg text-foreground/80">{milestone.description}</p>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
