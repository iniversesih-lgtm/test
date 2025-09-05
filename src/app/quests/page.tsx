import { QuestCard } from '@/components/quests/QuestCard';
import { quests } from '@/lib/data';

export default function QuestsPage() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {quests.map(quest => (
        <QuestCard key={quest.id} quest={quest} />
      ))}
    </div>
  );
}
