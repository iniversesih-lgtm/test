
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { localLeaderboard, teacher } from "@/lib/data";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { UserPlus, Copy } from "lucide-react";
import { AddStudentDialog } from "@/components/teacher/AddStudentDialog";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";

export default function ManageStudentsPage() {
    const { toast } = useToast();

    const copyTeacherId = () => {
        navigator.clipboard.writeText(teacher.id);
        toast({
            title: "Teacher ID Copied!",
            description: "You can now share your ID with students.",
        });
    };

  return (
    <div className="flex flex-col gap-8">
        <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold font-headline">Manage Students</h2>
            <div className="flex gap-2">
                <Input placeholder="Search students..." className="w-64" />
                <AddStudentDialog />
            </div>
        </div>
        <Card>
            <CardHeader className="flex flex-row justify-between items-center">
                <CardTitle>Your Teacher ID</CardTitle>
                <Button variant="outline" size="sm" onClick={copyTeacherId}>
                    <Copy className="mr-2"/>
                    Copy ID
                </Button>
            </CardHeader>
            <CardContent>
                <p className="text-lg font-mono p-2 bg-muted rounded-md">{teacher.id}</p>
            </CardContent>
        </Card>
      <Card>
        <CardHeader>
          <CardTitle>Class Roster</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {localLeaderboard.map((student) => (
              <Link href={`/teacher/students/${student.id}`} key={student.id} className="flex items-center gap-4 p-2 border rounded-lg hover:bg-muted transition-colors">
                <Avatar>
                    <AvatarImage src={student.avatarUrl} alt={student.name} data-ai-hint="profile avatar" />
                    <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                    <p className="font-semibold">{student.name}</p>
                    <p className="text-sm text-muted-foreground">ID: {student.id}</p>
                    <p className="text-sm text-muted-foreground">Score: {student.score}</p>
                </div>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
