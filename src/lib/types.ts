import type { LucideIcon } from "lucide-react";

export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  ecoScore: number;
  points: number;
  completedQuests: string[];
  impact: {
    trees: number;
    waste: number; // in kg
  };
  location: string;
  badges: Badge[];
  role: 'student' | 'teacher';
  teacherId?: string;
  studentIds?: string[];
  friendIds?: string[];
};

export type Quest = {
  id: string;
  title: string;
  description:string;
  points: number;
  category: 'Waste' | 'Energy' | 'Water' | 'Community';
  icon: LucideIcon;
  isCompleted: boolean;
};

export type Badge = {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
};

export type LeaderboardEntry = {
  id: string;
  rank: number;
  name: string;
  avatarUrl: string;
  score: number;
};

export type FeedPost = {
    id: string;
    userId: string;
    userName: string;
    userAvatar: string;
    mediaUrl: string;
    mediaType: 'image' | 'video';
    caption: string;
    timestamp: string;
    likes: number;
    comments: number;
}
