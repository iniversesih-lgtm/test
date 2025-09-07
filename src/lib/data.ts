import { Award, Droplets, Leaf, Medal, Recycle, Star, TreePine, Wind } from "lucide-react";
import type { Badge as BadgeType, Quest as QuestType, User as UserType, LeaderboardEntry as LeaderboardEntryType, FeedPost } from "./types";

export const user: UserType = {
  id: "",
  name: "New Student",
  email: "",
  avatarUrl: "https://picsum.photos/100/100",
  ecoScore: 0,
  points: 0,
  completedQuests: [],
  impact: {
    trees: 0,
    waste: 0,
  },
  location: "Earth",
  badges: [],
  role: 'student',
  teacherId: "",
  friendIds: [],
};

export const teacher: UserType = {
  id: "TCH-TEACHER-ID-001",
  name: "New Teacher",
  email: "",
  avatarUrl: "https://picsum.photos/100/100?t=1",
  ecoScore: 0,
  points: 0,
  completedQuests: [],
  impact: {
    trees: 0,
    waste: 0,
  },
  location: "Earth",
  badges: [],
  role: 'teacher',
  studentIds: [],
};

export const quests: QuestType[] = [
  { id: "q1", title: "Waste Segregation 101", description: "Properly segregate waste at home for a week. Submit a photo of your segregated bins.", points: 50, category: 'Waste', icon: Recycle, isCompleted: false },
  { id: "q2", title: "DIY Compost Bin", description: "Create your own compost bin from household materials. Share your creation!", points: 100, category: 'Waste', icon: Recycle, isCompleted: false },
  { id: "q3", title: "Energy Saver Hour", description: "Switch off all non-essential electronics for one hour every day for a week.", points: 75, category: 'Energy', icon: Wind, isCompleted: false },
  { id: "q4", title: "Community Cleanup Drive", description: "Organize or join a cleanup drive in your local park or neighborhood.", points: 150, category: 'Community', icon: Leaf, isCompleted: false },
  { id: "q5", title: "Plant a Native Tree", description: "Plant a native tree in your community and look after it.", points: 200, category: 'Community', icon: TreePine, isCompleted: false },
  { id: "q6", title: "Water Wise", description: "Fix a leaky tap at home or install a water-saving aerator.", points: 60, category: 'Water', icon: Droplets, isCompleted: false },
];

export const allBadges: BadgeType[] = [
  { id: "b1", name: "Eco-Novice", description: "Complete your first quest.", icon: Star },
  { id: "b2", name: "Waste Warrior", description: "Complete 5 waste-related quests.", icon: Recycle },
  { id: "b3", name: "Green Guardian", description: "Complete 10 quests.", icon: Award },
  { id: "b4", name: "Community Champion", description: "Complete 5 community quests.", icon: Leaf },
  { id: "b5", name: "Tree Hugger", description: "Plant 5 trees.", icon: TreePine },
  { id: "b6", name: "Eco-Master", description: "Earn 5000 points.", icon: Medal },
];

export const localLeaderboard: LeaderboardEntryType[] = [];

export const globalLeaderboard: LeaderboardEntryType[] = [];

export const submissions = [];

export const feedPosts: FeedPost[] = [];
