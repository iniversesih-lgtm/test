'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface LevelProgressSaplingProps {
  points: number;
}

// Simple linear growth for demo purposes
const getSaplingStage = (points: number) => {
    const level = Math.floor(points / 1000);
    if (level < 1) return 1;
    if (level < 2) return 2;
    if (level < 3) return 3;
    if (level < 4) return 4;
    return 5; // Max stage
};

export function LevelProgressSapling({ points }: LevelProgressSaplingProps) {
    const stage = getSaplingStage(points);
    const level = Math.floor(points / 1000);
    const pointsToNextLevel = 1000 - (points % 1000);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Your Eco-Growth</CardTitle>
                <CardDescription>Level {level} - Your progress is nurturing a virtual sapling!</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center gap-4">
                <TooltipProvider>
                    <Tooltip>
                        <TooltipTrigger>
                            <div className="w-48 h-48 flex items-end justify-center">
                                <svg viewBox="0 0 100 100" className="w-full h-full">
                                    <title>A growing sapling representing user level</title>
                                    {/* Base */}
                                    <path d="M 48,95 C 48,95 52,95 52,95 L 52,80 C 52,80 48,80 48,80 Z" fill="#A0522D" />

                                    {/* Stage 1 */}
                                    {stage >= 1 && <path d="M 50,80 Q 52,60 55,50" stroke="#8B4513" strokeWidth="2" fill="none" />}

                                    {/* Stage 2 */}
                                    {stage >= 2 && <path d="M 50,80 Q 48,65 45,55" stroke="#8B4513" strokeWidth="2.5" fill="none" />}
                                    {stage >= 2 && <circle cx="56" cy="49" r="5" fill="#228B22" />}

                                    {/* Stage 3 */}
                                    {stage >= 3 && <path d="M 50,70 Q 55,50 60,35" stroke="#8B4513" strokeWidth="3" fill="none" />}
                                    {stage >= 3 && <circle cx="44" cy="54" r="6" fill="#228B22" />}
                                    
                                    {/* Stage 4 */}
                                    {stage >= 4 && <path d="M 50,60 Q 45,40 40,25" stroke="#8B4513" strokeWidth="3.5" fill="none" />}
                                    {stage >= 4 && <circle cx="61" cy="34" r="7" fill="#006400" />}
                                    
                                    {/* Stage 5 */}
                                    {stage >= 5 && <path d="M 50,80 C 50,60 60,50 70,40" stroke="#8B4513" strokeWidth="4" fill="none" />}
                                    {stage >= 5 && <circle cx="39" cy="24" r="8" fill="#006400" />}
                                    {stage >= 5 && <circle cx="71" cy="39" r="6" fill="#2E8B57" />}

                                </svg>
                            </div>
                        </TooltipTrigger>
                        <TooltipContent>
                            <p>{pointsToNextLevel} points to the next level!</p>
                        </TooltipContent>
                    </Tooltip>
                </TooltipProvider>
                 <div className="text-center">
                    <p className="text-2xl font-bold">{points} <span className="text-sm font-normal text-muted-foreground">Total Points</span></p>
                </div>
            </CardContent>
        </Card>
    );
}
