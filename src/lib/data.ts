import { Award, Droplets, Leaf, Medal, Recycle, Star, TreePine, Wind } from "lucide-react";
import type { Badge as BadgeType, Quest as QuestType, User as UserType, LeaderboardEntry as LeaderboardEntryType, FeedPost } from "./types";

export const user: UserType = {
  id: "STU-AARAV-SHARMA-123",
  name: "Aarav Sharma",
  email: "aarav.sharma@example.com",
  avatarUrl: "https://picsum.photos/100/100",
  ecoScore: 75,
  points: 1250,
  completedQuests: ["Waste Segregation 101", "DIY Compost Bin"],
  impact: {
    trees: 5,
    waste: 20,
  },
  location: "Punjab",
  badges: [
    { id: "b1", name: "Eco-Novice", description: "Complete your first quest.", icon: Star },
    { id: "b2", name: "Waste Warrior", description: "Complete 5 waste-related quests.", icon: Recycle },
  ],
  role: 'student',
  teacherId: "TCH-PRIYA-SINGH-456",
  friendIds: ["STU-RIYA-GUPTA-789"],
};

export const teacher: UserType = {
  id: "TCH-PRIYA-SINGH-456",
  name: "Ms. Priya Singh",
  email: "priya.singh@example.com",
  avatarUrl: "https://picsum.photos/100/100?t=1",
  ecoScore: 0,
  points: 0,
  completedQuests: [],
  impact: {
    trees: 0,
    waste: 0,
  },
  location: "Punjab",
  badges: [],
  role: 'teacher',
  studentIds: ["STU-AARAV-SHARMA-123", "STU-RIYA-GUPTA-789"],
};

export const quests: QuestType[] = [
  { id: "q1", title: "Waste Segregation 101", description: "Properly segregate waste at home for a week. Submit a photo of your segregated bins.", points: 50, category: 'Waste', icon: Recycle, isCompleted: true },
  { id: "q2", title: "DIY Compost Bin", description: "Create your own compost bin from household materials. Share your creation!", points: 100, category: 'Waste', icon: Recycle, isCompleted: true },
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

export const localLeaderboard: LeaderboardEntryType[] = [
  { id: "STU-RIYA-GUPTA-789", rank: 1, name: "Riya Gupta", avatarUrl: "https://picsum.photos/100/100?a=1", score: 1800 },
  { id: "STU-AARAV-SHARMA-123", rank: 2, name: "Aarav Sharma", avatarUrl: "https://picsum.photos/100/100?a=2", score: 1250 },
  { id: "STU-SAMEER-SINGH-456", rank: 3, name: "Sameer Singh", avatarUrl: "https://picsum.photos/100/100?a=3", score: 1100 },
  { id: "STU-PRIYA-KAUR-789", rank: 4, name: "Priya Kaur", avatarUrl: "https://picsum.photos/100/100?a=4", score: 950 },
  { id: "STU-ROHAN-VERMA-123", rank: 5, name: "Rohan Verma", avatarUrl: "https://picsum.photos/100/100?a=5", score: 800 },
];

export const globalLeaderboard: LeaderboardEntryType[] = [
    { id: "STU-JOHN-DOE-1", rank: 1, name: "John Doe", avatarUrl: "https://picsum.photos/100/100?a=6", score: 5600 },
    { id: "STU-AISHA-KHAN-2", rank: 2, name: "Aisha Khan", avatarUrl: "https://picsum.photos/100/100?a=7", score: 5200 },
    { id: "STU-KENJI-TANAKA-3", rank: 3, name: "Kenji Tanaka", avatarUrl: "https://picsum.photos/100/100?a=8", score: 4850 },
    { id: "STU-FATIMA-SAYED-4", rank: 4, name: "Fatima Al-Sayed", avatarUrl: "https://picsum.photos/100/100?a=9", score: 4500 },
    { id: "STU-MARIA-GARCIA-5", rank: 5, name: "Maria Garcia", avatarUrl: "https://picsum.photos/100/100?a=10", score: 4300 },
    { id: "STU-RIYA-GUPTA-789", rank: 6, name: "Riya Gupta", avatarUrl: "https://picsum.photos/100/100?a=1", score: 1800 },
    { id: "STU-AARAV-SHARMA-123", rank: 7, name: "Aarav Sharma", avatarUrl: "https://picsum.photos/100/100?a=2", score: 1250 },
];

export const submissions = [
    {
        studentId: "STU-RIYA-GUPTA-789",
        studentName: "Riya Gupta",
        studentAvatar: "https://picsum.photos/100/100?a=1",
        questTitle: "Waste Segregation 101",
        submissionImage: "https://picsum.photos/400/300?q=1",
        comments: "We have been segregating for a week now.",
    },
    {
        studentId: "STU-AARAV-SHARMA-123",
        studentName: "Aarav Sharma",
        studentAvatar: "https://picsum.photos/100/100?a=2",
        questTitle: "Community Cleanup Drive",
        submissionImage: "https://picsum.photos/400/300?q=3",
        comments: "It was great to clean up the park!",
    }
];

export const feedPosts: FeedPost[] = [
    {
        id: "post1",
        userId: "STU-RIYA-GUPTA-789",
        userName: "Riya Gupta",
        userAvatar: "https://picsum.photos/100/100?a=1",
        mediaUrl: "https://picsum.photos/600/800?feed=1",
        mediaType: 'image',
        caption: "Planted a new tree in my backyard today! Let's make our planet greener. #EcoWarrior",
        timestamp: "2 hours ago",
        likes: 15,
        comments: 4,
    },
    {
        id: "post2",
        userId: "STU-AARAV-SHARMA-123",
        userName: "Aarav Sharma",
        userAvatar: "https://picsum.photos/100/100?a=2",
        mediaUrl: "https://picsum.photos/600/600?feed=2",
        mediaType: 'image',
        caption: "Finished my DIY compost bin. Turning waste into wealth!",
        timestamp: "1 day ago",
        likes: 22,
        comments: 8,
    },
     {
        id: "post3",
        userId: "STU-SAMEER-SINGH-456",
        userName: "Sameer Singh",
        userAvatar: "https://picsum.photos/100/100?a=3",
        mediaUrl: "https://picsum.photos/600/700?feed=3",
        mediaType: 'image',
        caption: "Participated in a beach cleanup today. It's sad to see so much plastic, but feels good to make a difference.",
        timestamp: "3 days ago",
        likes: 45,
        comments: 12,
    }
];
