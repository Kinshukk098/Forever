import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Music, PlayCircle, PauseCircle, SkipBack, SkipForward } from 'lucide-react';
import Image from 'next/image';

const songs = [
  { title: 'Perfect', artist: 'Ed Sheeran' },
  { title: 'All of Me', artist: 'John Legend' },
  { title: 'A Thousand Years', artist: 'Christina Perri' },
  { title: 'Lover', artist: 'Taylor Swift' },
  { title: 'Thinking Out Loud', artist: 'Ed Sheeran' },
  { title: 'I Will Always Love You', artist: 'Whitney Houston' },
];

export function Playlist() {
  return (
    <Card className="flex flex-col h-full shadow-lg border-primary/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline text-3xl text-secondary-foreground/90">
          <Music className="w-8 h-8 text-primary" />
          Our Playlist
        </CardTitle>
        <CardDescription>The soundtrack to our love story.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col gap-4">
        <div className="flex flex-col items-center gap-4 p-4 bg-secondary/50 rounded-lg border border-primary/10">
          <Image
            src="https://placehold.co/150x150"
            alt="Album Art"
            width={150}
            height={150}
            data-ai-hint="couple dancing"
            className="rounded-md shadow-lg"
          />
          <div>
            <h3 className="text-xl font-bold text-center text-secondary-foreground">Perfect</h3>
            <p className="text-sm text-center text-muted-foreground">Ed Sheeran</p>
          </div>
          <div className="flex items-center gap-6 text-primary">
            <SkipBack className="w-7 h-7 cursor-pointer hover:text-primary/80" />
            <PlayCircle className="w-12 h-12 cursor-pointer hover:text-primary/80" />
            <SkipForward className="w-7 h-7 cursor-pointer hover:text-primary/80" />
          </div>
        </div>
        <ScrollArea className="flex-grow h-48 pr-4">
          <ul className="space-y-2">
            {songs.map((song, index) => (
              <li key={index} className="flex justify-between items-center p-2 rounded-md hover:bg-secondary/50 cursor-pointer">
                <div>
                  <p className="font-medium text-foreground/90">{song.title}</p>
                  <p className="text-sm text-muted-foreground">{song.artist}</p>
                </div>
                <Music className="w-5 h-5 text-accent" />
              </li>
            ))}
          </ul>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
