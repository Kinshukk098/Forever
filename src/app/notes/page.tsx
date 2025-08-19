
"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { BookHeart, ArrowLeft } from 'lucide-react';
import { format } from 'date-fns';
import { useLocalStorage } from '@/hooks/use-local-storage';
import Link from 'next/link';

interface Note {
  text: string;
  date: string;
  author: 'Me' | 'Her';
}

const initialNotes: Note[] = [];

export default function NotesPage() {
  const [notes] = useLocalStorage<Note[]>('journal-notes', initialNotes);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className="flex flex-col items-center bg-background text-foreground min-h-screen font-body p-4 md:p-8">
      <div className="w-full max-w-3xl">
        <div className="mb-8">
          <Button asChild variant="ghost">
             <Link href="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back Home
            </Link>
          </Button>
        </div>
        <Card className="shadow-lg border-primary/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 font-headline text-4xl text-secondary-foreground/90">
              <BookHeart className="w-10 h-10 text-primary" />
              Our Notes
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isClient && notes.length > 0 ? (
              <ScrollArea className="h-[60vh] pr-4">
                <div className="space-y-6">
                  {notes.map((note, index) => (
                    <div key={index} className="p-4 bg-card rounded-lg border border-primary/10 shadow-sm transition-all hover:shadow-md">
                      <p className="text-foreground/80 text-lg leading-relaxed">{note.text}</p>
                      <p className="text-sm text-muted-foreground mt-3 pt-3 border-t border-primary/5">{format(new Date(note.date), "MMMM d, yyyy")} - by {note.author}</p>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <p>No notes yet. Go add one!</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
