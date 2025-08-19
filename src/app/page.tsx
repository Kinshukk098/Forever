import { Header } from '@/components/forever-and-always/header';
import { Countdowns } from '@/components/forever-and-always/countdowns';
import { Timeline } from '@/components/forever-and-always/timeline';
import { Gallery } from '@/components/forever-and-always/gallery';
import { Journal } from '@/components/forever-and-always/journal';
import { Playlist } from '@/components/forever-and-always/playlist';
import { SurpriseUnlock } from '@/components/forever-and-always/surprise-unlock';
import { LoveLetterGenerator } from '@/components/forever-and-always/love-letter-generator';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  return (
    <div className="flex flex-col items-center bg-background text-foreground min-h-screen font-body">
      <div className="w-full max-w-5xl px-4 md:px-8 py-8 md:py-16 space-y-20">
        <Header />
        <Countdowns />
        <Separator className="bg-primary/10 h-[2px]" />
        <Timeline />
        <Separator className="bg-primary/10 h-[2px]" />
        <Gallery />
        <Separator className="bg-primary/10 h-[2px]" />
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <Journal />
          <Playlist />
        </div>
        <Separator className="bg-primary/10 h-[2px]" />
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <SurpriseUnlock />
          <LoveLetterGenerator />
        </div>
      </div>
    </div>
  );
}
