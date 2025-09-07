import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Badge } from "@/lib/types";

export function BadgeCard({ badge }: { badge: Badge }) {
  return (
    <Card className="text-center flex flex-col items-center justify-start p-4 transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:bg-card">
      <CardHeader className="p-0 mb-4">
        <div className="flex justify-center items-center">
          <div className="p-4 bg-gradient-to-br from-primary/20 to-primary/5 rounded-full inline-flex border-2 border-primary/20">
            <badge.icon className="w-12 h-12 text-primary" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0 flex flex-col items-center">
        <CardTitle className="text-xl font-headline">{badge.name}</CardTitle>
        <CardDescription className="mt-2 text-sm h-12">{badge.description}</CardDescription>
      </CardContent>
    </Card>
  );
}
