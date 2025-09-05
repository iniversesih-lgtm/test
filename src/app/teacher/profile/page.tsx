import { teacher } from '@/lib/data';
import { ProfileHeader } from '@/components/dashboard/ProfileHeader';
import { StatCard } from '@/components/dashboard/StatCard';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Users, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CopyTeacherIdButton } from '@/components/teacher/CopyTeacherIdButton';


export default function TeacherProfilePage() {
  return (
    <div className="flex flex-col gap-8">
      <ProfileHeader user={teacher} />
       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Students" value="45" />
        <StatCard title="Quests Assigned" value="12" />
        <StatCard title="Avg. Score" value="1250" />
      </div>
       <Card>
            <CardHeader className="flex flex-row justify-between items-center">
                <div>
                    <CardTitle>Your Teacher ID</CardTitle>
                    <CardDescription>Share this with your students to connect.</CardDescription>
                </div>
                <CopyTeacherIdButton teacherId={teacher.id} />
            </CardHeader>
            <CardContent>
                <p className="text-lg font-mono p-2 bg-muted rounded-md">{teacher.id}</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>My Classes</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">Class management features will be shown here.</p>
            </CardContent>
      </Card>
    </div>
  );
}
