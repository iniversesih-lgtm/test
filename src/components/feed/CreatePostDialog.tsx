'use client';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Camera } from "lucide-react";

export function CreatePostDialog({ children }: { children: React.ReactNode }) {
  const { toast } = useToast();

  const handleSubmit = () => {
    toast({
      title: "Post Created!",
      description: `Your post has been shared to the EcoFeed.`,
    });
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create New Post</DialogTitle>
          <DialogDescription>
            Share your latest eco-friendly activity with the community.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid w-full max-w-sm items-center gap-1.5">
            <Label htmlFor="picture">Upload Photo/Video</Label>
            <div className="flex items-center gap-2">
                <Input id="picture" type="file" className="text-sm"/>
                <Camera className="h-5 w-5 text-muted-foreground" />
            </div>
            <p className="text-xs text-muted-foreground">Show us what you've been up to!</p>
          </div>
          <div className="grid w-full gap-1.5">
            <Label htmlFor="caption">Caption</Label>
            <Textarea placeholder="Write a caption..." id="caption" />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button type="submit" onClick={handleSubmit}>Share Post</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
