import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { LeaderboardEntry } from "@/lib/types";
import Link from "next/link";
import { user } from "@/lib/data";


interface LeaderboardTableProps {
  data: LeaderboardEntry[];
  isTeacherView?: boolean;
}


export function LeaderboardTable({ data, isTeacherView }: LeaderboardTableProps) {
  const isCurrentUser = (entry: LeaderboardEntry) => entry.id === user.id;

  const getHref = (entry: LeaderboardEntry) => {
    if (isCurrentUser(entry)) {
        return user.role === 'teacher' ? '/teacher/profile' : '/profile';
    }
    return isTeacherView ? `/teacher/students/${entry.id}` : '#';
  };
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Eco-Heroes</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">Rank</TableHead>
              <TableHead>User</TableHead>
              <TableHead className="text-right">Score</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((entry) => (
              <TableRow key={entry.rank} className={isCurrentUser(entry) ? 'bg-primary/10' : ''}>
                <TableCell className="font-medium text-lg">{entry.rank}</TableCell>
                <TableCell>
                  <Link href={getHref(entry)} className="flex items-center gap-3 group">
                    <Avatar>
                      <AvatarImage src={entry.avatarUrl} alt={entry.name} data-ai-hint="profile avatar" />
                      <AvatarFallback>{entry.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <span className={`font-medium ${isTeacherView || isCurrentUser(entry) ? 'group-hover:underline' : 'cursor-default'}`}>{entry.name}</span>
                  </Link>
                </TableCell>
                <TableCell className="text-right font-semibold">{entry.score}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
