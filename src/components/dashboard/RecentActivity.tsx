import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { quests } from "@/lib/data";
import { CheckCircle2 } from "lucide-react";

export function RecentActivity() {
    const completedQuests = quests.filter(q => q.isCompleted);
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>You've been busy saving the planet!</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
            <TableBody>
                {completedQuests.map(quest => (
                    <TableRow key={quest.id}>
                        <TableCell>
                            <div className="flex items-center gap-3">
                                <CheckCircle2 className="w-5 h-5 text-primary"/>
                                <div>
                                    <p className="font-medium">Completed: {quest.title}</p>
                                    <p className="text-sm text-muted-foreground">+{quest.points} points</p>
                                </div>
                            </div>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
