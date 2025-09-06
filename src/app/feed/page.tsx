import { feedPosts } from "@/lib/data";
import { FeedPostCard } from "@/components/feed/FeedPostCard";
import { CreatePostDialog } from "@/components/feed/CreatePostDialog";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";

export default function FeedPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold font-headline">EcoFeed</h2>
        <CreatePostDialog>
            <Button><PlusCircle className="mr-2"/>Create Post</Button>
        </CreatePostDialog>
      </div>
      <div className="max-w-2xl mx-auto w-full space-y-8">
        {feedPosts.map((post) => (
          <FeedPostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
