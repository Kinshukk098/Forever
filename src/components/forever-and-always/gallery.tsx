"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const mediaItems = [
  { id: 1, src: 'https://placehold.co/400x400', title: 'Beach Sunset', category: 'Trips', aiHint: 'couple beach sunset' },
  { id: 2, src: 'https://placehold.co/400x400', title: 'First Date Selfie', category: 'Our First Date', aiHint: 'couple selfie' },
  { id: 3, src: 'https://placehold.co/400x400', title: 'Cooking Together', category: 'Funny Moments', aiHint: 'couple cooking' },
  { id: 4, src: 'https://placehold.co/400x400', title: 'New Year\'s Kiss', category: 'Celebrations', aiHint: 'couple new year' },
  { id: 5, src: 'https://placehold.co/400x400', title: 'Mountain Hike', category: 'Trips', aiHint: 'couple hiking' },
  { id: 6, src: 'https://placehold.co/400x400', title: 'Making Faces', category: 'Funny Moments', aiHint: 'couple funny faces' },
  { id: 7, src: 'https://placehold.co/400x400', title: 'Birthday Surprise', category: 'Celebrations', aiHint: 'birthday surprise' },
  { id: 8, src: 'https://placehold.co/400x400', title: 'Paris Trip', category: 'Trips', aiHint: 'couple paris' },
];

const filters = ["All", "Our First Date", "Trips", "Funny Moments", "Celebrations"];

export function Gallery() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredMedia = mediaItems.filter(
    item => activeFilter === "All" || item.category === activeFilter
  );

  return (
    <section>
      <h2 className="text-4xl md:text-5xl font-headline text-center mb-4 text-secondary-foreground/90">Our Gallery</h2>
      <p className="text-center text-muted-foreground mb-8">A collection of our favorite moments.</p>
      <div className="flex justify-center flex-wrap gap-2 mb-8">
        {filters.map(filter => (
          <Button
            key={filter}
            variant={activeFilter === filter ? 'default' : 'secondary'}
            onClick={() => setActiveFilter(filter)}
            className="rounded-full px-6 transition-all"
          >
            {filter}
          </Button>
        ))}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {filteredMedia.map(item => (
          <Card key={item.id} className="overflow-hidden group border-primary/10 shadow-lg">
            <CardContent className="p-0">
              <Image
                src={item.src}
                alt={item.title}
                width={400}
                height={400}
                data-ai-hint={item.aiHint}
                className="aspect-square object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
              />
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
