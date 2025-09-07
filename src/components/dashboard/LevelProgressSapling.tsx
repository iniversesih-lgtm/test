'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface LevelProgressSaplingProps {
  points: number;
}

const getSaplingStage = (points: number) => {
    if (points <= 250) return 1;
    if (points <= 500) return 2;
    if (points <= 750) return 3;
    if (points <= 1000) return 4;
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
                            <div className="w-48 h-48 flex items-center justify-center">
                                <svg viewBox="0 0 200 200" className="w-full h-full">
                                    <title>A growing sapling representing user level</title>
                                    
                                    {/* Ground */}
                                    <path d="M 0,180 C 50,170 150,170 200,180 L 200,200 L 0,200 Z" fill="#967969" />

                                    <g className="tree-sway">
                                        {/* Stage 1: Sprout */}
                                        {stage >= 1 && (
                                            <g>
                                                <path d="M 100,180 Q 95,150 105,140" stroke="#6B8E23" strokeWidth="4" fill="none" />
                                                <path d="M 105,140 C 115,145 110,155 100,150" fill="#8FBC8F" />
                                                <path d="M 105,140 C 95,135 100,125 110,130" fill="#8FBC8F" />
                                            </g>
                                        )}

                                        {/* Stage 2: Sapling */}
                                        {stage >= 2 && (
                                            <g>
                                                <path d="M 100,180 Q 102,120 90,110" stroke="#A0522D" strokeWidth="5" fill="none" />
                                                <path d="M 90,110 C 80,115 85,125 95,120" fill="#6B8E23" />
                                                <path d="M 90,110 C 100,105 95,95 105,100" fill="#6B8E23" />
                                                <path d="M 98,140 C 88,145 83,135 93,130" fill="#8FBC8F" />
                                            </g>
                                        )}

                                        {/* Stage 3: Young Tree */}
                                        {stage >= 3 && (
                                            <g>
                                                <path d="M 100,180 L 100,90" stroke="#8B4513" strokeWidth="8" />
                                                <path d="M 100,120 Q 80,110 70,125" stroke="#8B4513" strokeWidth="4" fill="none"/>
                                                <ellipse cx="100" cy="80" rx="30" ry="25" fill="#556B2F" />
                                                <ellipse cx="80" cy="85" rx="25" ry="20" fill="#6B8E23" />
                                                <ellipse cx="120" cy="85" rx="25" ry="20" fill="#6B8E23" />
                                            </g>
                                        )}
                                        
                                        {/* Stage 4: Growing Tree */}
                                        {stage >= 4 && (
                                            <g>
                                                <path d="M 100,180 L 100,70" stroke="#8B4513" strokeWidth="12" />
                                                <path d="M 100,140 Q 120,130 130,145" stroke="#8B4513" strokeWidth="5" fill="none"/>
                                                <path d="M 100,110 Q 80,100 70,115" stroke="#8B4513" strokeWidth="5" fill="none"/>
                                                <ellipse cx="100" cy="60" rx="45" ry="35" fill="#2E8B57" />
                                                <ellipse cx="75" cy="70" rx="35" ry="25" fill="#3CB371" />
                                                <ellipse cx="125" cy="70" rx="35" ry="25" fill="#3CB371" />
                                            </g>
                                        )}
                                        
                                        {/* Stage 5: Full Tree */}
                                        {stage >= 5 && (
                                            <g>
                                                <path d="M 100,180 L 100,60" stroke="#8B4513" strokeWidth="15" />
                                                <path d="M 100,150 Q 130,130 140,150" stroke="#8B4513" strokeWidth="6" fill="none"/>
                                                <path d="M 100,120 Q 70,100 60,120" stroke="#8B4513" strokeWidth="6" fill="none"/>
                                                <path d="M 100,90 Q 120,80 130,90" stroke="#8B4513" strokeWidth="5" fill="none"/>
                                                <ellipse cx="100" cy="50" rx="60" ry="45" fill="#006400" />
                                                <ellipse cx="70" cy="60" rx="40" ry="30" fill="#228B22" />
                                                <ellipse cx="130" cy="60" rx="40" ry="30" fill="#228B22" />
                                                <ellipse cx="100" cy="35" rx="30" ry="25" fill="#556B2F" />
                                            </g>
                                        )}
                                    </g>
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

    
