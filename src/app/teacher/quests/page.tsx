'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { BookOpen } from "lucide-react";
import { quests } from "@/lib/data";
import { QuestEditorDialog } from "@/components/teacher/QuestEditorDialog";

export default function ManageQuestsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold font-headline">Manage Quests</h2>
        <QuestEditorDialog>
          <Button><BookOpen className="mr-2"/>Create New Quest</Button>
        </QuestEditorDialog>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {quests.map(quest => (
          <Card key={quest.id}>
            <CardHeader>
              <CardTitle>{quest.title}</CardTitle>
              <CardDescription>{quest.points} points</CardDescription>
            </CardHeader>
            <CardContent>
              <p>{quest.description}</p>
            </CardContent>
            <CardFooter className="flex justify-end p-4">
                <QuestEditorDialog quest={quest}>
                  <Button variant="outline" size="sm">Edit</Button>
                </QuestEditorDialog>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
