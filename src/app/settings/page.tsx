
'use client';

import { EditProfileDialog } from "@/components/dashboard/EditProfileDialog";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { user } from "@/lib/data";
import { LogOut, User } from "lucide-react";
import { useRouter } from "next/navigation";


export default function SettingsPage() {
    const router = useRouter();

    const handleLogout = () => {
        // In a real app, you'd clear the user's session here.
        router.push('/login');
    };

    return (
        <div className="flex flex-col gap-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold font-headline">Settings</h2>
            <Card>
                <CardHeader>
                    <CardTitle>Profile Settings</CardTitle>
                    <CardDescription>Manage your personal information.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                   <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-3">
                            <User className="w-5 h-5 text-muted-foreground" />
                            <p>Edit your profile details</p>
                        </div>
                        <EditProfileDialog user={user}>
                            <Button variant="outline">Edit Profile</Button>
                        </EditProfileDialog>
                   </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Appearance</CardTitle>
                    <CardDescription>Customize the look and feel of the app.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                   <div className="flex items-center justify-between p-4 border rounded-lg">
                       <div>
                            <p className="font-medium">Theme</p>
                            <p className="text-sm text-muted-foreground">Select a light or dark theme.</p>
                       </div>
                        <ThemeToggle />
                   </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Account</CardTitle>
                    <CardDescription>Manage your account settings.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                   <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-3">
                            <LogOut className="w-5 h-5 text-destructive" />
                            <p>Logout of your account</p>
                        </div>
                        <Button variant="destructive" onClick={handleLogout}>Logout</Button>
                   </div>
                </CardContent>
            </Card>
        </div>
    )
}
