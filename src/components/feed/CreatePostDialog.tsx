'use client';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Camera } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { user } from "@/lib/data";
import { Globe, ImageIcon, VideoIcon } from "lucide-react";

export function CreatePost() {
  const { toast } = useToast();

  const handleSubmit = () => {
    toast({
      title: "Post Created!",
      description: `Your post has been shared to the EcoFeed.`,
    });
  };

  return (
    <div className="flex gap-4 p-4 border-b">
        <Avatar className="h-12 w-12">
            <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint="profile avatar" />
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1 space-y-4">
            <Textarea
                placeholder="What's happening?"
                className="text-lg border-none focus-visible:ring-0 ring-offset-0 p-0 shadow-none"
                rows={2}
            />
             <div className="flex justify-between items-center">
                <div className="flex gap-4 text-primary">
                   <button className="p-2 rounded-full hover:bg-primary/10">
                        <ImageIcon className="h-5 w-5" />
                        <span className="sr-only">Add image</span>
                   </button>
                    <button className="p-2 rounded-full hover:bg-primary/10">
                        <VideoIcon className="h-5 w-5" />
                        <span className="sr-only">Add video</span>
                    </button>
                </div>
                <Button onClick={handleSubmit} className="rounded-full font-bold">Post</Button>
             </div>
        </div>
    </div>
  );
}
