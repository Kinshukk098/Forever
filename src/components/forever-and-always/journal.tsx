"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { BookHeart, ArrowRight } from 'lucide-react';
import { format } from 'date-fns';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useLocalStorage } from '@/hooks/use-local-storage';
import Link from 'next/link';

interface Note {
  text: string;
  date: string;
  author: 'Me' | 'Her';
}

const initialNotes: Note[] = [
  { text: "Today you made me smile when you sent that funny cat video. It totally made my day.", date: "2024-05-20", author: "Me" },
  { text: "Remembering our first trip to the beach. I can't wait to go back with you.", date: "2024-05-18", author: "Her" },
];

export function Journal() {
  const [notes, setNotes] = useLocalStorage<Note[]>('journal-notes', initialNotes);
  const [newNote, setNewNote] = useState("");
  const [author, setAuthor] = useState<'Me' | 'Her'>('Me');

  const handleSave = () => {
    if (newNote.trim()) {
      const note: Note = {
        text: newNote.trim(),
        date: new Date().toISOString(),
        author,
      };
      setNotes([note, ...notes]);
      setNewNote("");
    }
  };

  return (
    <Card className="flex flex-col h-full shadow-lg border-primary/10">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="flex items-center gap-2 font-headline text-3xl text-secondary-foreground/90">
            <BookHeart className="w-8 h-8 text-primary" />
            Love Journal
          </CardTitle>
          <Button asChild variant="link" className="text-primary">
            <Link href="/notes">
              Our Notes <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </Button>
        </div>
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
          <RadioGroup value={author} onValueChange={(value) => setAuthor(value as 'Me' | 'Her')} className="flex items-center space-x-4 pt-2">
             <div className="flex items-center space-x-2">
                <RadioGroupItem value="Me" id="me" />
                <Label htmlFor="me">By Me</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Her" id="her" />
                <Label htmlFor="her">By Her</Label>
              </div>
          </RadioGroup>
        </div>
        <ScrollArea className="flex-grow h-48 pr-4">
          <div className="space-y-4">
            {notes.slice(0, 3).map((note, index) => (
              <div key={index} className="p-3 bg-secondary/50 rounded-lg border border-primary/10">
                <p className="text-foreground/80">{note.text}</p>
                <p className="text-xs text-muted-foreground mt-2">{format(new Date(note.date), "MMMM d, yyyy")} - by {note.author}</p>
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
