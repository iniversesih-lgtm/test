import { feedPosts, localLeaderboard } from "@/lib/data";
import { FeedPostCard } from "@/components/feed/FeedPostCard";
import { CreatePost } from "@/components/feed/CreatePostDialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";

const trends = [
    { topic: '#PlasticFree', posts: '12.5k posts' },
    { topic: '#GoGreen', posts: '8.2k posts' },
    { topic: '#SustainableLiving', posts: '5.1k posts' },
    { topic: '#ClimateAction', posts: '4.8k posts' },
];

export default function FeedPage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 flex flex-col gap-8">
            <h2 className="text-2xl font-bold font-headline px-4">Home</h2>
            <CreatePost />
            <Separator />
            <div className="flex flex-col">
                {feedPosts.map((post) => (
                <FeedPostCard key={post.id} post={post} />
                ))}
            </div>
        </div>
        <aside className="hidden lg:flex flex-col gap-6 sticky top-20">
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Trends for you</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {trends.map(trend => (
                        <div key={trend.topic}>
                            <p className="font-semibold text-sm hover:underline cursor-pointer">{trend.topic}</p>
                            <p className="text-xs text-muted-foreground">{trend.posts}</p>
                        </div>
                    ))}
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Who to follow</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {localLeaderboard.slice(0, 3).map(user => (
                        <div key={user.id} className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <Avatar className="h-10 w-10">
                                    <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint="profile avatar" />
                                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold text-sm hover:underline cursor-pointer">{user.name}</p>
                                    <p className="text-xs text-muted-foreground">@{user.name.replace(/\s/g, '')}</p>
                                </div>
                            </div>
                            <Button size="sm" variant="outline">Follow</Button>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </aside>
    </div>
  );
}
