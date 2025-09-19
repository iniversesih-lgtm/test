

'use client';

import { usePathname } from 'next/navigation';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { useLanguage } from '@/contexts/LanguageContext';

const titles: { [key: string]: { [lang: string]: string } } = {
  '/': { en: 'Student Dashboard', hi: 'छात्र डैशबोर्ड', pa: 'ਵਿਦਿਆਰਥੀ ਡੈਸ਼ਬੋਰਡ' },
  '/profile': { en: 'My Profile', hi: 'मेरी प्रोफाइल', pa: 'ਮੇਰੀ ਪ੍ਰੋਫਾਈਲ' },
  '/quests': { en: 'Eco-Quests', hi: 'इको-क्वेस्ट्स', pa: 'ਈਕੋ-ਕਵੈਸਟਸ' },
  '/rewards': { en: 'Rewards Gallery', hi: 'पुरस्कार गैलरी', pa: 'ਇਨਾਮ ਗੈਲਰੀ' },
  '/leaderboard': { en: 'Leaderboard', hi: 'लीडरबोर्ड', pa: 'ਲੀਡਰਬੋਰਡ' },
  '/friends': { en: 'Friends', hi: 'दोस्त', pa: 'ਦੋਸਤ' },
  '/feed': { en: 'EcoFeed', hi: 'इकोफ़ीड', pa: 'ਈਕੋਫੀਡ' },
  '/settings': { en: 'Settings', hi: 'सेटिंग्स', pa: 'ਸੈਟਿੰਗਾਂ' },
  '/login': { en: 'Login', hi: 'लॉग इन करें', pa: 'ਲਾਗਿਨ' },
  '/eco-snap': { en: 'Eco Snap', hi: 'इको स्नैप', pa: 'ਈਕੋ ਸਨੈਪ' },
  '/teacher/dashboard': { en: 'Teacher Dashboard', hi: 'शिक्षक डैशबोर्ड', pa: 'ਅਧਿਆਪਕ ਡੈਸ਼ਬੋਰਡ' },
  '/teacher/profile': { en: 'My Profile', hi: 'मेरी प्रोफाइल', pa: 'ਮੇਰੀ ਪ੍ਰੋਫਾਈਲ' },
  '/teacher/students': { en: 'Manage Students', hi: 'छात्रों का प्रबंधन करें', pa: 'ਵਿਦਿਆਰਥੀਆਂ ਦਾ ਪ੍ਰਬੰਧਨ ਕਰੋ' },
  '/teacher/quests': { en: 'Manage Quests', hi: 'क्वेस्ट्स प्रबंधित करें', pa: 'ਕਵੈਸਟਸ ਦਾ ਪ੍ਰਬੰਧਨ ਕਰੋ' },
  '/teacher/submissions': { en: 'Review Submissions', hi: 'सबमिशन की समीक्षा करें', pa: 'ਸਬਮਿਸ਼ਨਾਂ ਦੀ ਸਮੀਖਿਆ ਕਰੋ' },
};

export function AppHeader() {
  const pathname = usePathname();
  const { language } = useLanguage();
  
  let currentTitle = titles[pathname]?.[language] || 'EcoEd';

  // This check is intentionally simple for the prototype.
  // A real app would fetch the student's name.
  if (pathname.startsWith('/teacher/students/')) {
    currentTitle = {
      en: "Student Profile",
      hi: "छात्र प्रोफाइल",
      pa: "ਵਿਦਿਆਰਥੀ ਪ੍ਰੋਫਾਈਲ"
    }[language];
  }

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
      <div className="md:hidden">
        <SidebarTrigger />
      </div>
      <h1 className="text-xl font-semibold md:text-2xl font-headline">{currentTitle}</h1>
    </header>
  );
}
