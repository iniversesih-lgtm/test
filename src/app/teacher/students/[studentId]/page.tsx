'use client';

import { user, quests, allBadges } from '@/lib/data';
import { ProfileHeader } from '@/components/dashboard/ProfileHeader';
import { StatCard } from '@/components/dashboard/StatCard';
import { MyBadges } from '@/components/dashboard/MyBadges';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ImpactStatsCard } from '@/components/dashboard/ImpactStatsCard';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

// This is a mock page. In a real app, you would fetch student data based on params.studentId
export default function StudentProfilePage({ params }: { params: { studentId: string } }) {
  // For demo purposes, we'll just show the main user's data.
  // A real implementation would fetch the specific student's data.
  const student = user; 
  const router = useRouter();

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" onClick={() => router.back()}>
          <ArrowLeft />
          <span className="sr-only">Back</span>
        </Button>
        <ProfileHeader user={student} />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Eco-Score" value={student.ecoScore} />
        <StatCard title="Points" value={student.points} />
        <StatCard title="Quests Completed" value={student.completedQuests.length} />
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Level Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.floor(student.points / 1000)}</div>
            <p className="text-xs text-muted-foreground">
              {student.points % 1000} / 1000 points to next level
            </p>
            <Progress value={(student.points % 1000) / 10} className="mt-2 h-2" />
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <ImpactStatsCard impact={student.impact} />
        <MyBadges badges={student.badges} />
      </div>
       <RecentActivity />
    </div>
  );
}
