
"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Music, PlayCircle, SkipBack, SkipForward, PlusCircle } from 'lucide-react';
import Image from 'next/image';
import { useLocalStorage } from '@/hooks/use-local-storage';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface Song {
  title: string;
  artist: string;
}

export function Playlist() {
  const [songs, setSongs] = useLocalStorage<Song[]>('playlist-songs', []);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [newSongTitle, setNewSongTitle] = useState('');
  const [newSongArtist, setNewSongArtist] = useState('');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const currentSong = songs[currentSongIndex];

  const handleAddSong = () => {
    if (newSongTitle.trim() && newSongArtist.trim()) {
      setSongs([...songs, { title: newSongTitle, artist: newSongArtist }]);
      setNewSongTitle('');
      setNewSongArtist('');
      if (songs.length === 0) {
        setCurrentSongIndex(0);
      }
    }
  };

  const handleNextSong = () => {
    if (songs.length > 0) {
      setCurrentSongIndex((prevIndex) => (prevIndex + 1) % songs.length);
    }
  };

  const handlePrevSong = () => {
    if (songs.length > 0) {
      setCurrentSongIndex((prevIndex) => (prevIndex - 1 + songs.length) % songs.length);
    }
  };

  const handleSelectSong = (index: number) => {
    setCurrentSongIndex(index);
  };

  const handlePlaySong = () => {
    if (currentSong) {
      const searchQuery = encodeURIComponent(`${currentSong.title} ${currentSong.artist}`);
      const youtubeUrl = `https://www.youtube.com/results?search_query=${searchQuery}`;
      window.open(youtubeUrl, '_blank');
    }
  };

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
            <h3 className="text-xl font-bold text-center text-secondary-foreground">{currentSong?.title || 'Add a song'}</h3>
            <p className="text-sm text-center text-muted-foreground">{currentSong?.artist || 'to get started'}</p>
          </div>
          <div className="flex items-center gap-6 text-primary">
            <SkipBack className="w-7 h-7 cursor-pointer hover:text-primary/80" onClick={handlePrevSong} />
            <PlayCircle className="w-12 h-12 cursor-pointer hover:text-primary/80" onClick={handlePlaySong} />
            <SkipForward className="w-7 h-7 cursor-pointer hover:text-primary/80" onClick={handleNextSong} />
          </div>
        </div>
        <ScrollArea className="flex-grow h-36 pr-4">
           {isClient && songs.length > 0 ? (
              <ul className="space-y-2">
                {songs.map((song, index) => (
                  <li 
                    key={index} 
                    className={`flex justify-between items-center p-2 rounded-md cursor-pointer ${index === currentSongIndex ? 'bg-primary/20' : 'hover:bg-secondary/50'}`}
                    onClick={() => handleSelectSong(index)}
                  >
                    <div>
                      <p className="font-medium text-foreground/90">{song.title}</p>
                      <p className="text-sm text-muted-foreground">{song.artist}</p>
                    </div>
                    <Music className={`w-5 h-5 ${index === currentSongIndex ? 'text-primary' : 'text-accent'}`} />
                  </li>
                ))}
              </ul>
            ) : (
                <div className="text-center py-8 text-muted-foreground">
                    <p>Your playlist is empty.</p>
                </div>
            )}
        </ScrollArea>
      </CardContent>
       <CardFooter className="flex-col items-start gap-2 pt-4 border-t border-primary/10">
          <div className="flex w-full gap-2">
            <Input 
              placeholder="Song Title" 
              value={newSongTitle}
              onChange={(e) => setNewSongTitle(e.target.value)}
              className="bg-background/50"
            />
            <Input 
              placeholder="Artist" 
              value={newSongArtist}
              onChange={(e) => setNewSongArtist(e.target.value)}
              className="bg-background/50"
            />
          </div>
          <Button onClick={handleAddSong} className="w-full" disabled={!newSongTitle.trim() || !newSongArtist.trim()}>
            <PlusCircle className="w-4 h-4 mr-2" />
            Add Song
          </Button>
      </CardFooter>
    </Card>
  );
}
