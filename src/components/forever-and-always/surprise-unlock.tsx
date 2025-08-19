"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Gift, Lock, Unlock, MessageSquareHeart } from 'lucide-react';
import { format } from 'date-fns';

const anniversaryDate = new Date();
anniversaryDate.setFullYear(anniversaryDate.getFullYear(), 7, 22);

export function SurpriseUnlock() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isNoteRevealed, setIsNoteRevealed] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    const now = new Date();
    if (now >= anniversaryDate) {
      setIsUnlocked(true);
    }
  }, []);

  return (
    <Card className="flex flex-col h-full shadow-lg border-primary/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline text-3xl text-secondary-foreground/90">
          <Gift className="w-8 h-8 text-primary" />
          Secret Messages
        </CardTitle>
        <CardDescription>Little surprises just for you.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col justify-between gap-6">
        <div className="p-4 bg-secondary/50 rounded-lg border border-primary/10 text-center">
          <h3 className="font-bold text-lg mb-2 text-secondary-foreground">Anniversary Surprise</h3>
          {isClient ? (
            isUnlocked ? (
              <div className="flex flex-col items-center gap-2 text-green-700">
                <Unlock className="w-8 h-8" />
                <p className="font-medium">Happy Anniversary! This section is now unlocked. Check back for a special poem on the day!</p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <Lock className="w-8 h-8" />
                <p>This surprise unlocks on {format(anniversaryDate, "MMMM d, yyyy")}</p>
              </div>
            )
          ) : (
             <div className="h-16"></div>
          )}
        </div>
        <div className="p-4 bg-secondary/50 rounded-lg border border-primary/10 text-center flex flex-col items-center">
          <h3 className="font-bold text-lg mb-2 text-secondary-foreground">A Hidden Note</h3>
            <Button onClick={() => setIsNoteRevealed(!isNoteRevealed)} variant="outline" className="mb-4">
              <MessageSquareHeart className="w-4 h-4 mr-2" />
              {isNoteRevealed ? 'Hide Note' : 'Click to Reveal'}
            </Button>
          {isNoteRevealed && (
            <div className="p-4 bg-background rounded-md animate-fade-in">
              <p className="text-lg text-primary italic">"You are my today and all of my tomorrows."</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
