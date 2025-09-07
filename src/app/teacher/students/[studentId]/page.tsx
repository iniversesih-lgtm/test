'use client';

import { user, quests, allBadges } from '@/lib/data';
import { ProfileHeader } from '@/components/dashboard/ProfileHeader';
import { StatCard } from '@/components/dashboard/StatCard';
import { MyBadges } from '@/components/dashboard/MyBadges';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ImpactStatsCard } from '@/components/dashboard/ImpactStatsCard';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { LevelProgressSapling } from '@/components/dashboard/LevelProgressSapling';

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
        <h2 className="text-2xl font-bold font-headline">Student Profile</h2>
      </div>

      <ProfileHeader user={student} />
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Eco-Score" value={student.ecoScore} />
        <StatCard title="Quests Completed" value={student.completedQuests.length} />
        <div className="lg:col-span-2">
            <LevelProgressSapling points={student.points} />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <ImpactStatsCard impact={student.impact} />
         <div className="lg:col-span-2">
            <MyBadges badges={student.badges} />
         </div>
      </div>

      <RecentActivity />
    </div>
  );
}
