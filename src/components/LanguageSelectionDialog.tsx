
'use client';

import { useEffect, useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLanguage } from '@/contexts/LanguageContext';

export function LanguageSelectionDialog() {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<string>(language);

  useEffect(() => {
    const hasSelectedLanguage = localStorage.getItem('ecoed-lang-selected');
    if (!hasSelectedLanguage) {
      setIsOpen(true);
    }
  }, []);

  const handleSave = () => {
    setLanguage(selectedLanguage as 'en' | 'hi' | 'pa');
    localStorage.setItem('ecoed-lang-selected', 'true');
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]" onInteractOutside={(e) => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle>Select Your Language</DialogTitle>
          <DialogDescription>
            Choose your preferred language for the application.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <Select defaultValue={language} onValueChange={setSelectedLanguage}>
            <SelectTrigger>
              <SelectValue placeholder="Select a language" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="en">English</SelectItem>
              <SelectItem value="hi">हिन्दी (Hindi)</SelectItem>
              <SelectItem value="pa">ਪੰਜਾਬੀ (Punjabi)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <DialogFooter>
          <Button onClick={handleSave}>Save Preference</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
