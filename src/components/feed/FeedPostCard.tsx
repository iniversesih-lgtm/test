'use client';
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { FeedPost } from "@/lib/types";
import { Heart, MessageCircle, Send } from "lucide-react";

export function FeedPostCard({ post }: { post: FeedPost }) {
  return (
    <Card className="rounded-xl">
      <CardHeader className="p-4">
        <div className="flex items-center gap-3">
            <Link href="#">
                <Avatar>
                    <AvatarImage src={post.userAvatar} alt={post.userName} data-ai-hint="profile avatar" />
                    <AvatarFallback>{post.userName.charAt(0)}</AvatarFallback>
                </Avatar>
            </Link>
            <Link href="#" className="font-semibold hover:underline">{post.userName}</Link>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="aspect-square w-full relative">
            <Image 
                src={post.mediaUrl} 
                alt={post.caption} 
                fill 
                className="object-cover"
                data-ai-hint="eco-friendly activity"
            />
        </div>
      </CardContent>
      <CardFooter className="p-4 pb-2 flex flex-col items-start gap-3">
         <div className="flex gap-4">
            <Button variant="ghost" size="icon">
                <Heart className="w-6 h-6"/>
                <span className="sr-only">Like</span>
            </Button>
             <Button variant="ghost" size="icon">
                <MessageCircle className="w-6 h-6"/>
                <span className="sr-only">Comment</span>
            </Button>
             <Button variant="ghost" size="icon">
                <Send className="w-6 h-6"/>
                <span className="sr-only">Share</span>
            </Button>
        </div>
        <div className="text-sm font-semibold">{post.likes} likes</div>
        <div>
            <span className="font-semibold mr-2">{post.userName}</span>
            <span>{post.caption}</span>
        </div>
         <Link href="#" className="text-sm text-muted-foreground">View all {post.comments} comments</Link>
         <p className="text-xs text-muted-foreground uppercase">{post.timestamp}</p>
      </CardFooter>
    </Card>
  );
}
