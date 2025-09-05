import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/dashboard/StatCard";
import { Users, BookOpen, CheckCircle } from "lucide-react";

export default function TeacherDashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <h2 className="text-2xl font-bold font-headline">Welcome, Teacher!</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <StatCard title="Total Students" value="45" />
        <StatCard title="Quests Assigned" value="12" />
        <StatCard title="Submissions to Review" value="8" />
      </div>
       <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="flex gap-4">
          <button className="flex items-center gap-2 p-4 border rounded-lg hover:bg-secondary">
            <Users />
            <span>Manage Students</span>
          </button>
          <button className="flex items-center gap-2 p-4 border rounded-lg hover:bg-secondary">
            <BookOpen />
            <span>Create Quest</span>
          </button>
           <button className="flex items-center gap-2 p-4 border rounded-lg hover:bg-secondary">
            <CheckCircle />
            <span>Review Submissions</span>
          </button>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Recent Student Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Student activity feed will be shown here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
