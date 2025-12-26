
import { User, Tweet } from './types';

export const CURRENT_USER: User = {
  id: 'u1',
  username: 'tech_guru',
  displayName: 'Tech Guru',
  avatar: 'https://picsum.photos/seed/tech/200',
  bio: 'Building the future of the web. TypeScript & AI enthusiast. 🚀',
  following: ['u2', 'u3'],
  followers: ['u4'],
  isMe: true
};

export const MOCK_USERS: User[] = [
  {
    id: 'u2',
    username: 'ai_explorer',
    displayName: 'AI Explorer',
    avatar: 'https://picsum.photos/seed/ai/200',
    bio: 'Discovering the latest in LLMs and Neural Networks.',
    following: ['u1'],
    followers: ['u1', 'u3'],
  },
  {
    id: 'u3',
    username: 'pixel_art',
    displayName: 'Pixel Perfect',
    avatar: 'https://picsum.photos/seed/art/200',
    bio: 'UI/UX Designer & Digital Artist. Creating beauty one pixel at a time.',
    following: ['u1'],
    followers: ['u1', 'u2'],
  },
  {
    id: 'u4',
    username: 'daily_code',
    displayName: 'Daily Coder',
    avatar: 'https://picsum.photos/seed/code/200',
    bio: 'Software engineer sharing daily tips and tricks.',
    following: [],
    followers: [],
  }
];

export const INITIAL_TWEETS: Tweet[] = [
  {
    id: 't1',
    userId: 'u2',
    content: "The new Gemini 2.5 Flash model is incredibly fast! The latency is practically non-existent. #AI #Gemini",
    timestamp: Date.now() - 3600000,
    likedBy: ['u1', 'u3'],
    comments: [
      { id: 'c1', userId: 'u1', tweetId: 't1', content: "Agreed! It's a game changer for real-time apps.", timestamp: Date.now() - 1800000 }
    ]
  },
  {
    id: 't2',
    userId: 'u3',
    content: "Just finished a new minimalist UI kit. Focus on whitespace and typography. What do you guys think? 🎨",
    timestamp: Date.now() - 7200000,
    likedBy: ['u2'],
    comments: []
  }
];
