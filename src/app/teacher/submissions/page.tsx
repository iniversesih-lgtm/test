'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";

const submissions = [
    {
        studentId: "STU-AARAV-SHARMA-123",
        studentName: "Aarav Sharma",
        studentAvatar: "https://picsum.photos/100/100?a=2",
        questTitle: "DIY Compost Bin",
        submissionImage: "https://picsum.photos/400/300?q=2",
        comments: "It was fun making this! My family is excited to start composting.",
    },
    {
        studentId: "STU-RIYA-GUPTA-789",
        studentName: "Riya Gupta",
        studentAvatar: "https://picsum.photos/100/100?a=1",
        questTitle: "Waste Segregation 101",
        submissionImage: "https://picsum.photos/400/300?q=1",
        comments: "We have been segregating for a week now.",
    }
]

export default function ReviewSubmissionsPage() {
    const { toast } = useToast();

    const handleApprove = (studentName: string, questTitle: string) => {
        toast({
            title: "Submission Approved",
            description: `${studentName}'s submission for "${questTitle}" has been approved.`,
        });
    };

    const handleRequestRevision = (studentName: string, questTitle: string) => {
        toast({
            title: "Revision Requested",
            description: `A revision has been requested for ${studentName}'s submission of "${questTitle}".`,
            variant: "destructive"
        });
    };

  return (
    <div className="flex flex-col gap-8">
      <h2 className="text-2xl font-bold font-headline">Review Submissions</h2>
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
                        <Button variant="outline" onClick={() => handleRequestRevision(submission.studentName, submission.questTitle)}>Request Revision</Button>
                        <Button onClick={() => handleApprove(submission.studentName, submission.questTitle)}>Approve</Button>
                    </div>
                </CardContent>
            </Card>
        ))}
      </div>
    </div>
  );
}
