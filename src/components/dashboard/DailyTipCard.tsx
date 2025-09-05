
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getPersonalizedEcoTip } from "@/ai/flows/personalized-eco-tips";
import { user } from "@/lib/data";
import { Lightbulb } from "lucide-react";

async function Tip() {
  try {
    const ecoTip = await getPersonalizedEcoTip({
      location: user.location,
      completedQuests: user.completedQuests,
    });
    return (
      <>
        <p className="text-lg font-semibold">&quot;{ecoTip.tip}&quot;</p>
        <p className="text-sm text-muted-foreground mt-2">{ecoTip.explanation}</p>
      </>
    );
  } catch (error) {
    console.error("Failed to fetch eco-tip:", error);
    return (
       <>
        <p className="text-lg font-semibold">&quot;Use a reusable water bottle instead of buying single-use plastic ones.&quot;</p>
        <p className="text-sm text-muted-foreground mt-2">This simple change reduces plastic waste and saves the energy used to produce, transport, and dispose of plastic bottles. A default tip is shown when a personalized one can't be fetched.</p>
      </>
    );
  }
}


export async function DailyTipCard() {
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
        <Tip />
      </CardContent>
    </Card>
  );
}
