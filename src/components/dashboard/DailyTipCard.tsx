import { Suspense } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { getPersonalizedEcoTip } from '@/ai/flows/personalized-eco-tips';
import { user } from '@/lib/data';
import { Lightbulb } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

async function Tip() {
  try {
    const ecoTip = await getPersonalizedEcoTip({
      location: user.location,
      completedQuests: user.completedQuests,
      ecoScore: user.ecoScore,
    });

    return (
      <p className="text-lg text-foreground">
        &ldquo;{ecoTip.tip}&rdquo;
      </p>
    );
  } catch (error) {
    console.error("Failed to fetch eco-tip:", error);
    return (
      <p className="text-lg text-destructive-foreground bg-destructive/80 p-3 rounded-md">
        Could not load tip. Please try again later.
      </p>
    );
  }
}

function TipSkeleton() {
    return (
        <div className="space-y-2">
            <Skeleton className="h-6 w-3/4" />
        </div>
    );
}

export function DailyTipCard() {
  return (
    <Card className="bg-amber-500/10 border-amber-500/20 col-span-1 lg:col-span-2">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-medium text-amber-600">Daily Eco-Tip</CardTitle>
        <Lightbulb className="h-5 w-5 text-amber-600" />
      </CardHeader>
      <CardContent>
        <Suspense fallback={<TipSkeleton />}>
          <Tip />
        </Suspense>
      </CardContent>
    </Card>
  );
}
