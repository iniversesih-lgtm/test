'use client';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatCard } from "@/components/dashboard/StatCard";
import { Users, BookOpen, CheckCircle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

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
        <CardContent className="flex flex-wrap gap-4">
          <Button asChild>
            <Link href="/teacher/students" className="flex items-center gap-2">
              <Users />
              <span>Manage Students</span>
            </Link>
          </Button>
          <Button asChild>
            <Link href="/teacher/quests" className="flex items-center gap-2">
              <BookOpen />
              <span>Create Quest</span>
            </Link>
          </Button>
           <Button asChild>
            <Link href="/teacher/submissions" className="flex items-center gap-2">
              <CheckCircle />
              <span>Review Submissions</span>
            </Link>
          </Button>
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
