import { user } from '@/lib/data';
import { ProfileHeader } from '@/components/dashboard/ProfileHeader';
import { StatCard } from '@/components/dashboard/StatCard';
import { ImpactStatsCard } from '@/components/dashboard/ImpactStatsCard';
import { MyBadges } from '@/components/dashboard/MyBadges';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DailyTipCard } from '@/components/dashboard/DailyTipCard';

export default function StudentProfilePage() {
  const student = user; 

  return (
    <div className="flex flex-col gap-8">
      <ProfileHeader user={student} />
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
        <div className="lg:col-span-2">
           <DailyTipCard />
        </div>
        <ImpactStatsCard impact={user.impact} />
      </div>
       <div className="grid gap-4 lg:grid-cols-2">
        <MyBadges badges={student.badges} />
        <RecentActivity />
      </div>
    </div>
  );
}
