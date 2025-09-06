import { user } from '@/lib/data';
import { ProfileHeader } from '@/components/dashboard/ProfileHeader';
import { StatCard } from '@/components/dashboard/StatCard';
import { ImpactStatsCard } from '@/components/dashboard/ImpactStatsCard';
import { MyBadges } from '@/components/dashboard/MyBadges';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { DailyTipCard } from '@/components/dashboard/DailyTipCard';
import { LevelProgressSapling } from '@/components/dashboard/LevelProgressSapling';

export default function StudentProfilePage() {
  const student = user; 

  return (
    <div className="flex flex-col gap-8">
      <ProfileHeader user={student} />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Eco-Score" value={student.ecoScore} />
        <StatCard title="Quests Completed" value={student.completedQuests.length} />
        <div className="lg:col-span-2">
            <LevelProgressSapling points={student.points} />
        </div>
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
