"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { format } from 'date-fns';
import { CalendarIcon, Loader2, Wand2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { generateLoveLetter } from '@/ai/flows/generate-love-letter';
import { useToast } from '@/hooks/use-toast';
import { ScrollArea } from '../ui/scroll-area';

const formSchema = z.object({
  milestones: z.string().min(20, "Please share a bit more about your memories to create a truly personal letter."),
  unlockDate: z.date({ required_error: "An unlock date is required." }),
});

export function LoveLetterGenerator() {
  const [isLoading, setIsLoading] = useState(false);
  const [letter, setLetter] = useState('');
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      milestones: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setLetter('');
    try {
      const result = await generateLoveLetter({
        milestones: values.milestones,
        unlockDate: format(values.unlockDate, "yyyy-MM-dd"),
      });
      setLetter(result.loveLetter);
    } catch (error) {
      console.error("Error generating love letter:", error);
      toast({
        title: "Oh no!",
        description: "Something went wrong while writing the letter. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="flex flex-col h-full shadow-lg border-primary/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline text-3xl text-secondary-foreground/90">
          <Wand2 className="w-8 h-8 text-primary" />
          AI Love Letter
        </CardTitle>
        <CardDescription>Craft a romantic letter based on your unique story.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col gap-4">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="milestones"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Our Special Memories</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., Our first trip to the beach, the day we adopted our puppy, movie nights on the couch..."
                      className="h-28 bg-background/50"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="unlockDate"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Unlock Date</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal bg-background/50",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {field.value ? format(field.value, "PPP") : <span>Pick a date</span>}
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) => date < new Date()}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Writing...
                </>
              ) : (
                'Generate Letter'
              )}
            </Button>
          </form>
        </Form>
        {letter && (
           <ScrollArea className="flex-grow h-48 pr-4 mt-4">
            <div className="mt-4 p-4 border-t border-primary/10">
              <h3 className="font-headline text-xl mb-2 text-secondary-foreground">Your Generated Letter:</h3>
              <p className="whitespace-pre-wrap text-foreground/80 font-body leading-relaxed">{letter}</p>
            </div>
           </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}
