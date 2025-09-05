'use client';

import { useState, useEffect, useCallback } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getPersonalizedEcoTip } from "@/ai/flows/personalized-eco-tips";
import { user } from "@/lib/data";
import { Lightbulb, RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

type EcoTip = {
  tip: string;
  explanation: string;
};

const defaultTip: EcoTip = {
  tip: "Use a reusable water bottle instead of buying single-use plastic ones.",
  explanation: "This simple change reduces plastic waste and saves the energy used to produce, transport, and dispose of plastic bottles. A default tip is shown when a personalized one can't be fetched."
};

function TipContent({ tip, isLoading, onRegenerate }: { tip: EcoTip | null, isLoading: boolean, onRegenerate: () => void }) {
  if (isLoading && !tip) {
    return (
      <div className="space-y-2">
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </div>
    );
  }

  const displayTip = tip || defaultTip;

  return (
    <>
      <p className="text-lg font-semibold">&quot;{displayTip.tip}&quot;</p>
      <p className="text-sm text-muted-foreground mt-2">{displayTip.explanation}</p>
      <div className="flex justify-end mt-4">
        <Button variant="ghost" size="sm" onClick={onRegenerate} disabled={isLoading}>
          <RotateCw className={`mr-2 h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          Regenerate
        </Button>
      </div>
    </>
  );
}

export function DailyTipCard() {
  const [ecoTip, setEcoTip] = useState<EcoTip | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchTip = useCallback(async () => {
    setIsLoading(true);
    try {
      const tip = await getPersonalizedEcoTip({
        location: user.location,
        completedQuests: user.completedQuests,
      });
      setEcoTip(tip);
    } catch (error) {
      console.error("Failed to fetch eco-tip:", error);
      setEcoTip(defaultTip); // Fallback to default tip
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTip();
  }, [fetchTip]);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <Lightbulb className="w-6 h-6 text-primary"/>
          <div>
            <CardTitle>Daily Eco-Tip</CardTitle>
            <CardDescription>Your personalized tip for today.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <TipContent tip={ecoTip} isLoading={isLoading} onRegenerate={fetchTip} />
      </CardContent>
    </Card>
  );
}
