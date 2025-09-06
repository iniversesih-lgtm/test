import { QuestCard } from '@/components/quests/QuestCard';
import { quests, user } from '@/lib/data';
import { LevelProgressSapling } from '@/components/dashboard/LevelProgressSapling';

export default function QuestsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="max-w-md mx-auto w-full">
         <LevelProgressSapling points={user.points} />
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {quests.map(quest => (
          <QuestCard key={quest.id} quest={quest} />
        ))}
      </div>
    </div>
  );
}
