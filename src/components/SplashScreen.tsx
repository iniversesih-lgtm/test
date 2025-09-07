'use client';

import { Leaf } from "lucide-react";
import { useEffect, useState } from "react";

export function SplashScreen() {
    const [isExiting, setIsExiting] = useState(false);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        // Start exit animation after a delay
        const exitTimer = setTimeout(() => {
            setIsExiting(true);
        }, 2000); // splash screen is visible for 2s

        // Hide component completely after exit animation finishes
        const visibilityTimer = setTimeout(() => {
            setIsVisible(false);
        }, 3000); // 2s visible + 1s fade-out

        return () => {
            clearTimeout(exitTimer);
            clearTimeout(visibilityTimer);
        };
    }, []);

    if (!isVisible) {
        return null;
    }

    return (
        <div className={`fixed inset-0 z-[100] flex items-center justify-center bg-background ${isExiting ? 'splash-animation-out' : ''}`}>
            <div className="splash-animation-in flex items-center gap-4">
                <Leaf className="w-16 h-16 text-primary" />
                <h1 className="text-5xl font-bold font-headline text-primary">EcoEd</h1>
            </div>
        </div>
    );
}
