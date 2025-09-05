import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LeaderboardTable } from "@/components/leaderboard/LeaderboardTable";
import { localLeaderboard, globalLeaderboard, user } from "@/lib/data";
import { Globe, MapPin } from "lucide-react";

export default function LeaderboardPage() {
  const isTeacher = user.role === 'teacher';

  return (
    <Tabs defaultValue="local" className="w-full">
      <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
        <TabsTrigger value="local"><MapPin className="mr-2"/>Local</TabsTrigger>
        <TabsTrigger value="global"><Globe className="mr-2"/>Global</TabsTrigger>
      </TabsList>
      <TabsContent value="local">
        <LeaderboardTable data={localLeaderboard} isTeacherView={isTeacher} />
      </TabsContent>
      <TabsContent value="global">
        <LeaderboardTable data={globalLeaderboard} isTeacherView={isTeacher} />
      </TabsContent>
    </Tabs>
  );
}
