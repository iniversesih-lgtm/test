import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { User } from "@/lib/types";

export function ProfileHeader({ user }: { user: User }) {
  return (
    <div className="flex items-center gap-4">
      <Avatar className="h-16 w-16 border-2 border-primary">
        <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint="profile avatar" />
        <AvatarFallback className="text-2xl">{user.name.charAt(0)}</AvatarFallback>
      </Avatar>
      <div>
        <h2 className="text-2xl font-bold font-headline">Welcome back, {user.name.split(' ')[0]}!</h2>
        <p className="text-muted-foreground">Let's make a positive impact today.</p>
      </div>
    </div>
  );
}
