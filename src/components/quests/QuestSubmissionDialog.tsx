'use client';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import type { Quest } from "@/lib/types";
import { Camera } from "lucide-react";

export function QuestSubmissionDialog({ quest }: { quest: Quest }) {
  const { toast } = useToast();

  const handleSubmit = () => {
    toast({
      title: "Quest Submitted!",
      description: `Your submission for "${quest.title}" is under review.`,
    });
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant={quest.isCompleted ? "outline" : "default"} disabled={quest.isCompleted}>
            {quest.isCompleted ? 'Completed' : 'Complete Quest'}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Complete: {quest.title}</DialogTitle>
          <DialogDescription>
            {quest.description}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="picture">Evidence (Photo/Video)</Label>
            <div className="flex items-center gap-2">
                <Input id="picture" type="file" className="text-sm"/>
                <Camera className="h-5 w-5 text-muted-foreground" />
            </div>
            <p className="text-xs text-muted-foreground">Upload proof of completion.</p>
          </div>
          <div className="grid w-full gap-1.5">
            <Label htmlFor="comments">Comments (Optional)</Label>
            <Textarea placeholder="Any notes about your quest..." id="comments" />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="submit" onClick={handleSubmit}>Submit for {quest.points} points</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
