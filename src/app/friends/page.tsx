'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { localLeaderboard, user } from "@/lib/data";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { UserPlus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

export default function FriendsPage() {
    const { toast } = useToast();

    // In a real app, you'd fetch the friend data based on user.friendIds
    const friends = localLeaderboard.filter(u => user.friendIds?.includes(u.id));

    const handleAddFriend = () => {
        toast({
            title: "Friend Added!",
            description: `You are now friends.`,
        });
    };

  return (
    <div className="flex flex-col gap-8">
        <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold font-headline">My Friends</h2>
            <div className="flex gap-2">
                <Input placeholder="Search friends..." className="w-64" />
                <Dialog>
                    <DialogTrigger asChild>
                        <Button><UserPlus className="mr-2"/>Add Friend</Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                        <DialogTitle>Add Friend</DialogTitle>
                        <DialogDescription>
                            Enter your friend's unique ID to connect with them.
                        </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                        <div className="grid w-full max-w-sm items-center gap-1.5">
                            <Label htmlFor="friendId">Friend's ID</Label>
                            <Input id="friendId" placeholder="STU-..." />
                        </div>
                        </div>
                        <DialogFooter>
                        <DialogClose asChild>
                            <Button type="submit" onClick={handleAddFriend}>Add Friend</Button>
                        </DialogClose>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
        </div>
      <Card>
        <CardHeader>
          <CardTitle>Friends List</CardTitle>
        </CardHeader>
        <CardContent>
          {friends.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {friends.map((friend) => (
                <Link href={`#`} key={friend.id} className="flex items-center gap-4 p-2 border rounded-lg hover:bg-muted transition-colors">
                    <Avatar>
                        <AvatarImage src={friend.avatarUrl} alt={friend.name} data-ai-hint="profile avatar" />
                        <AvatarFallback>{friend.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                        <p className="font-semibold">{friend.name}</p>
                        <p className="text-sm text-muted-foreground">Score: {friend.score}</p>
                    </div>
                </Link>
                ))}
            </div>
          ): (
            <p className="text-muted-foreground text-center">You haven't added any friends yet. Add friends to see them here!</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
