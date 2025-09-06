'use client';

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { submissions as initialSubmissions, user, quests } from "@/lib/data";


export default function ReviewSubmissionsPage() {
    const [submissions, setSubmissions] = useState(initialSubmissions);
    const { toast } = useToast();

    const handleApprove = (studentName: string, questTitle: string, index: number) => {
        const submission = submissions[index];
        const quest = quests.find(q => q.title === questTitle);

        if (quest && submission.studentId === user.id) {
            user.points += quest.points;
        }
        
        toast({
            title: "Submission Approved",
            description: `${studentName}'s submission for "${questTitle}" has been approved. ${quest?.points || 0} points awarded.`,
        });

        setSubmissions(prev => prev.filter((_, i) => i !== index));
    };

    const handleRequestRevision = (studentName: string, questTitle: string, index: number) => {
        toast({
            title: "Revision Requested",
            description: `A revision has been requested for ${studentName}'s submission of "${questTitle}".`,
            variant: "destructive"
        });
        setSubmissions(prev => prev.filter((_, i) => i !== index));
    };

  return (
    <div className="flex flex-col gap-8">
      <h2 className="text-2xl font-bold font-headline">Review Submissions</h2>
      {submissions.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
            {submissions.map((submission, index) => (
                <Card key={index}>
                    <CardHeader>
                        <Link href={`/teacher/students/${submission.studentId}`} className="flex items-center gap-4 group">
                            <Avatar>
                                <AvatarImage src={submission.studentAvatar} alt={submission.studentName} data-ai-hint="profile avatar" />
                                <AvatarFallback>{submission.studentName.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <CardTitle className="text-base group-hover:underline">{submission.studentName}</CardTitle>
                                <p className="text-sm text-muted-foreground">{submission.questTitle}</p>
                            </div>
                        </Link>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="aspect-video w-full overflow-hidden rounded-md">
                            <Image src={submission.submissionImage} alt={`Submission for ${submission.questTitle}`} width={400} height={300} className="object-cover w-full h-full" data-ai-hint="quest submission" />
                        </div>
                        {submission.comments && (
                            <blockquote className="border-l-2 pl-4 italic text-muted-foreground">
                                {submission.comments}
                            </blockquote>
                        )}
                        <div className="flex justify-end gap-2">
                            <Button variant="outline" onClick={() => handleRequestRevision(submission.studentName, submission.questTitle, index)}>Request Revision</Button>
                            <Button onClick={() => handleApprove(submission.studentName, submission.questTitle, index)}>Approve</Button>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
      ) : (
        <Card>
            <CardContent className="p-8 text-center text-muted-foreground">
                <p>No submissions to review at this time.</p>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
