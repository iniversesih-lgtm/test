import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Quest } from "@/lib/types";
import { CheckCircle2 } from "lucide-react";
import { QuestSubmissionDialog } from "./QuestSubmissionDialog";

export function QuestCard({ quest }: { quest: Quest }) {
  const { icon: Icon, ...serializableQuest } = quest;

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <CardTitle className="text-xl">{quest.title}</CardTitle>
            <CardDescription>{quest.description}</CardDescription>
          </div>
          <Icon className="w-8 h-8 text-muted-foreground" />
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex items-center space-x-2">
            <Badge variant="secondary">{quest.category}</Badge>
            <Badge variant="outline">{quest.points} Points</Badge>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        {quest.isCompleted ? (
            <div className="flex items-center gap-2 text-primary">
                <CheckCircle2 className="w-5 h-5"/>
                <span className="font-semibold">Completed</span>
            </div>
        ) : (
            <div></div>
        )}
        <QuestSubmissionDialog quest={serializableQuest} />
      </CardFooter>
    </Card>
  );
}
