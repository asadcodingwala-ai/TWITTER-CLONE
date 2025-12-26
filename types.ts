
export interface User {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  bio: string;
  following: string[]; // User IDs
  followers: string[]; // User IDs
  isMe?: boolean;
}

export interface Comment {
  id: string;
  userId: string;
  tweetId: string;
  content: string;
  timestamp: number;
}

export interface Tweet {
  id: string;
  userId: string;
  content: string;
  timestamp: number;
  likedBy: string[]; // User IDs
  comments: Comment[];
  isAIGenerated?: boolean;
}

export interface Trend {
  topic: string;
  category: string;
  tweetCount: string;
}
