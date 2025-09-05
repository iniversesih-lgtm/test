import { BadgeCard } from '@/components/rewards/BadgeCard';
import { allBadges } from '@/lib/data';

export default function RewardsPage() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {allBadges.map(badge => (
        <BadgeCard key={badge.id} badge={badge} />
      ))}
    </div>
  );
}
