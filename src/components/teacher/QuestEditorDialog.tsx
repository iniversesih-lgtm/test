'use client';
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import type { Quest } from "@/lib/types";

export function QuestEditorDialog({ quest, children }: { quest?: Omit<Quest, 'icon'>, children: React.ReactNode }) {
  const { toast } = useToast();
  const isEditing = !!quest;

  const handleSubmit = () => {
    toast({
      title: isEditing ? "Quest Updated!" : "Quest Created!",
      description: `The quest details have been saved successfully.`,
    });
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Edit Quest" : "Create New Quest"}</DialogTitle>
          <DialogDescription>
            {isEditing ? "Update the details for this quest." : "Fill in the details for the new quest."}
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="title">Title</Label>
            <Input id="title" defaultValue={quest?.title} />
          </div>
           <div className="grid gap-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" defaultValue={quest?.description} />
          </div>
           <div className="grid grid-cols-2 gap-4">
             <div className="grid gap-2">
                <Label htmlFor="points">Points</Label>
                <Input id="points" type="number" defaultValue={quest?.points} />
            </div>
             <div className="grid gap-2">
                <Label htmlFor="category">Category</Label>
                <Select defaultValue={quest?.category}>
                    <SelectTrigger id="category">
                        <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Waste">Waste</SelectItem>
                        <SelectItem value="Energy">Energy</SelectItem>
                        <SelectItem value="Water">Water</SelectItem>
                        <SelectItem value="Community">Community</SelectItem>
                    </SelectContent>
                </Select>
            </div>
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="submit" onClick={handleSubmit}>{isEditing ? "Save Changes" : "Create Quest"}</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
