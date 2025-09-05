'use client';

import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Copy } from "lucide-react";

export function CopyTeacherIdButton({ teacherId }: { teacherId: string }) {
    const { toast } = useToast();

    const copyTeacherId = () => {
        navigator.clipboard.writeText(teacherId);
        toast({
            title: "Teacher ID Copied!",
            description: "You can now share your ID with students.",
        });
    };

    return (
        <Button variant="outline" size="sm" onClick={copyTeacherId}>
            <Copy className="mr-2"/>
            Copy ID
        </Button>
    );
}
