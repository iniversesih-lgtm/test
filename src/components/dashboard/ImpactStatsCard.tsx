import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TreePine, Recycle } from "lucide-react";
import type { User } from "@/lib/types";

export function ImpactStatsCard({ impact }: { impact: User['impact'] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Impact</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center">
          <TreePine className="h-8 w-8 text-primary mr-4" />
          <div>
            <div className="text-2xl font-bold">{impact.trees}</div>
            <p className="text-sm text-muted-foreground">Trees Planted</p>
          </div>
        </div>
        <div className="flex items-center">
          <Recycle className="h-8 w-8 text-accent mr-4" />
          <div>
            <div className="text-2xl font-bold">{impact.waste} kg</div>
            <p className="text-sm text-muted-foreground">Waste Recycled</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
