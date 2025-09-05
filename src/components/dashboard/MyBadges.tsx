import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import type { Badge } from "@/lib/types";

export function MyBadges({ badges }: { badges: Badge[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Badges</CardTitle>
      </CardHeader>
      <CardContent>
        <TooltipProvider>
          <div className="flex flex-wrap gap-4">
            {badges.map((badge) => (
              <Tooltip key={badge.id}>
                <TooltipTrigger>
                  <div className="p-3 bg-secondary rounded-full">
                    <badge.icon className="w-6 h-6 text-secondary-foreground" />
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p className="font-semibold">{badge.name}</p>
                  <p>{badge.description}</p>
                </TooltipContent>
              </Tooltip>
            ))}
          </div>
        </TooltipProvider>
      </CardContent>
    </Card>
  );
}
