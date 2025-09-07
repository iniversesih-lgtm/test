'use client';
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { FeedPost } from "@/lib/types";
import { Heart, MessageCircle, Repeat, Send } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export function FeedPostCard({ post }: { post: FeedPost }) {
  return (
    <Card className="rounded-none border-x-0 border-t-0 shadow-none first:border-t">
      <CardContent className="p-4">
        <div className="flex gap-4">
          <Link href="#">
            <Avatar className="h-12 w-12">
              <AvatarImage src={post.userAvatar} alt={post.userName} data-ai-hint="profile avatar" />
              <AvatarFallback>{post.userName.charAt(0)}</AvatarFallback>
            </Avatar>
          </Link>
          <div className="flex-1 space-y-2">
            <div className="flex items-baseline gap-2">
              <Link href="#" className="font-bold hover:underline">{post.userName}</Link>
              <span className="text-sm text-muted-foreground">@{post.userName.replace(/\s/g, '')}</span>
              <span className="text-sm text-muted-foreground">·</span>
              <span className="text-sm text-muted-foreground hover:underline cursor-pointer">{post.timestamp}</span>
            </div>
            
            <p className="text-base">{post.caption}</p>

            {post.mediaUrl && (
                <div className="aspect-video w-full relative rounded-2xl overflow-hidden border">
                    <Image 
                        src={post.mediaUrl} 
                        alt={post.caption} 
                        fill 
                        className="object-cover"
                        data-ai-hint="eco-friendly activity"
                    />
                </div>
            )}
            <div className="flex justify-between items-center pt-2 text-muted-foreground max-w-sm">
                <Button variant="ghost" size="sm" className="flex items-center gap-2 hover:text-rose-500">
                    <Heart className="w-5 h-5"/>
                    <span className="text-sm">{post.likes}</span>
                </Button>
                <Button variant="ghost" size="sm" className="flex items-center gap-2 hover:text-primary">
                    <MessageCircle className="w-5 h-5"/>
                     <span className="text-sm">{post.comments}</span>
                </Button>
                <Button variant="ghost" size="sm" className="flex items-center gap-2 hover:text-green-500">
                    <Repeat className="w-5 h-5"/>
                    <span className="sr-only">Repost</span>
                </Button>
                <Button variant="ghost" size="icon" className="hover:text-primary">
                    <Send className="w-5 h-5"/>
                    <span className="sr-only">Share</span>
                </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
