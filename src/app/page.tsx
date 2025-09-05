import { user } from '@/lib/data';
import { ProfileHeader } from '@/components/dashboard/ProfileHeader';
import { StatCard } from '@/components/dashboard/StatCard';
import { DailyTipCard } from '@/components/dashboard/DailyTipCard';
import { ImpactStatsCard } from '@/components/dashboard/ImpactStatsCard';
import { MyBadges } from '@/components/dashboard/MyBadges';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <ProfileHeader user={user} />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Eco-Score" value={user.ecoScore} />
        <StatCard title="Points" value={user.points} />
        <StatCard title="Quests Completed" value={user.completedQuests.length} />
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Level Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.floor(user.points / 1000)}</div>
            <p className="text-xs text-muted-foreground">
              {user.points % 1000} / 1000 points to next level
            </p>
            <Progress value={(user.points % 1000) / 10} className="mt-2 h-2" />
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <DailyTipCard />
        <ImpactStatsCard impact={user.impact} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <MyBadges badges={user.badges} />
        <RecentActivity />
      </div>
    </div>
  );
}
