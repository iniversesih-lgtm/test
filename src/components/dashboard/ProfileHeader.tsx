import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { User } from "@/lib/types";
import { Button } from "../ui/button";
import { EditProfileDialog } from "./EditProfileDialog";

export function ProfileHeader({ user }: { user: User }) {
  return (
    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div className="flex items-center gap-4">
            <Avatar className="h-20 w-20 border-4 border-primary/80 shadow-lg">
                <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint="profile avatar" />
                <AvatarFallback className="text-3xl">{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
                <h2 className="text-4xl font-bold font-headline">Welcome back, {user.name.split(' ')[0]}!</h2>
                <p className="text-muted-foreground text-lg">Let's make a positive impact today.</p>
            </div>
        </div>
         <EditProfileDialog user={user}>
            <Button variant="outline">Edit Profile</Button>
        </EditProfileDialog>
    </div>
  );
}
