import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Badge } from "@/lib/types";

export function BadgeCard({ badge }: { badge: Badge }) {
  return (
    <Card className="text-center">
      <CardHeader>
        <div className="flex justify-center">
          <div className="p-4 bg-primary/10 rounded-full inline-flex">
            <badge.icon className="w-10 h-10 text-primary" />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <CardTitle>{badge.name}</CardTitle>
        <CardDescription className="mt-2">{badge.description}</CardDescription>
      </CardContent>
    </Card>
  );
}
