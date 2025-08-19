"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { BookHeart } from 'lucide-react';
import { format } from 'date-fns';

interface Note {
  text: string;
  date: string;
}

const initialNotes: Note[] = [
  { text: "Today you made me smile when you sent that funny cat video. It totally made my day.", date: "2024-05-20" },
  { text: "Remembering our first trip to the beach. I can't wait to go back with you.", date: "2024-05-18" },
];

export function Journal() {
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [newNote, setNewNote] = useState("");

  const handleSave = () => {
    if (newNote.trim()) {
      const note: Note = {
        text: newNote.trim(),
        date: new Date().toISOString().split('T')[0],
      };
      setNotes([note, ...notes]);
      setNewNote("");
    }
  };

  return (
    <Card className="flex flex-col h-full shadow-lg border-primary/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline text-3xl text-secondary-foreground/90">
          <BookHeart className="w-8 h-8 text-primary" />
          Love Journal
        </CardTitle>
        <CardDescription>Short notes about our life together.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col gap-4">
        <div className="space-y-2">
          <Textarea
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Today you made me smile when..."
            className="w-full h-24 bg-background/50"
          />
        </div>
        <ScrollArea className="flex-grow h-48 pr-4">
          <div className="space-y-4">
            {notes.map((note, index) => (
              <div key={index} className="p-3 bg-secondary/50 rounded-lg border border-primary/10">
                <p className="text-foreground/80">{note.text}</p>
                <p className="text-xs text-muted-foreground mt-2">{format(new Date(note.date), "MMMM d, yyyy")}</p>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
      <CardFooter>
        <Button onClick={handleSave} className="w-full" disabled={!newNote.trim()}>Add Note</Button>
      </CardFooter>
    </Card>
  );
}
