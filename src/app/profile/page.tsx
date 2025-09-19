
'use client';

import { useState } from 'react';
import { user } from '@/lib/data';
import { ProfileHeader } from '@/components/dashboard/ProfileHeader';
import { StatCard } from '@/components/dashboard/StatCard';
import { ImpactStatsCard } from '@/components/dashboard/ImpactStatsCard';
import { MyBadges } from '@/components/dashboard/MyBadges';
import { RecentActivity } from '@/components/dashboard/RecentActivity';
import { DailyTipCard } from '@/components/dashboard/DailyTipCard';
import { LevelProgressSapling } from '@/components/dashboard/LevelProgressSapling';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { LanguageSelectionDialog } from '@/components/LanguageSelectionDialog';
import { useLanguage } from '@/contexts/LanguageContext';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function StudentProfilePage() {
  const student = user; 
  const [debugPoints, setDebugPoints] = useState(student.points);
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex flex-col gap-8">
      <LanguageSelectionDialog />
      <ProfileHeader user={student} />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Eco-Score" value={student.ecoScore} />
        <StatCard title="Quests Completed" value={student.completedQuests.length} />
        <div className="lg:col-span-2">
            <LevelProgressSapling points={debugPoints} />
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
           <DailyTipCard />
        </div>
        <ImpactStatsCard impact={user.impact} />
      </div>
       <div className="grid gap-4 lg:grid-cols-2">
        <MyBadges badges={student.badges} />
        <RecentActivity />
      </div>
        <Card>
            <CardHeader>
                <CardTitle>Language & Region</CardTitle>
                <CardDescription>Choose your preferred language.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="w-full max-w-xs">
                    <Label htmlFor="language-select">Language</Label>
                    <Select value={language} onValueChange={(value) => setLanguage(value as 'en' | 'hi' | 'pa')}>
                        <SelectTrigger id="language-select">
                            <SelectValue placeholder="Select language" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="en">English</SelectItem>
                            <SelectItem value="hi">हिन्दी (Hindi)</SelectItem>
                            <SelectItem value="pa">ਪੰਜਾਬੀ (Punjabi)</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </CardContent>
        </Card>
      <Card className="border-dashed border-destructive">
          <CardHeader>
              <CardTitle className="text-destructive">Dev Control: Test Sapling Growth</CardTitle>
          </CardHeader>
          <CardContent>
              <Label htmlFor="points-slider">Points: {debugPoints}</Label>
              <Slider 
                id="points-slider"
                min={0} 
                max={1200} 
                step={50} 
                value={[debugPoints]} 
                onValueChange={(value) => setDebugPoints(value[0])}
              />
              <p className="text-sm text-muted-foreground mt-2">Use this slider to see how the tree grows at different point values. This is for testing and will be removed later.</p>
          </CardContent>
      </Card>
    </div>
  );
}
