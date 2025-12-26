
import { useState, useCallback, useEffect } from 'react';
import { Tweet, User, Comment } from '../types';
import { INITIAL_TWEETS, CURRENT_USER, MOCK_USERS } from '../constants';

export const useTwitter = () => {
  const [tweets, setTweets] = useState<Tweet[]>(() => {
    const saved = localStorage.getItem('skyfeed_tweets');
    return saved ? JSON.parse(saved) : INITIAL_TWEETS;
  });

  const [users, setUsers] = useState<User[]>([...MOCK_USERS, CURRENT_USER]);

  useEffect(() => {
    localStorage.setItem('skyfeed_tweets', JSON.stringify(tweets));
  }, [tweets]);

  const postTweet = useCallback((content: string) => {
    const newTweet: Tweet = {
      id: `t-${Date.now()}`,
      userId: CURRENT_USER.id,
      content,
      timestamp: Date.now(),
      likedBy: [],
      comments: []
    };
    setTweets(prev => [newTweet, ...prev]);
  }, []);

  const deleteTweet = useCallback((tweetId: string) => {
    setTweets(prev => prev.filter(t => t.id !== tweetId));
  }, []);

  const editTweet = useCallback((tweetId: string, content: string) => {
    setTweets(prev => prev.map(t => 
      t.id === tweetId ? { ...t, content } : t
    ));
  }, []);

  const likeTweet = useCallback((tweetId: string) => {
    setTweets(prev => prev.map(t => {
      if (t.id === tweetId) {
        const isLiked = t.likedBy.includes(CURRENT_USER.id);
        return {
          ...t,
          likedBy: isLiked 
            ? t.likedBy.filter(id => id !== CURRENT_USER.id) 
            : [...t.likedBy, CURRENT_USER.id]
        };
      }
      return t;
    }));
  }, []);

  const commentOnTweet = useCallback((tweetId: string, content: string) => {
    setTweets(prev => prev.map(t => {
      if (t.id === tweetId) {
        const newComment: Comment = {
          id: `c-${Date.now()}`,
          userId: CURRENT_USER.id,
          tweetId,
          content,
          timestamp: Date.now()
        };
        return {
          ...t,
          comments: [...t.comments, newComment]
        };
      }
      return t;
    }));
  }, []);

  const followUser = useCallback((targetUserId: string) => {
    setUsers(prev => prev.map(u => {
      if (u.isMe) {
        const isFollowing = u.following.includes(targetUserId);
        return {
          ...u,
          following: isFollowing 
            ? u.following.filter(id => id !== targetUserId) 
            : [...u.following, targetUserId]
        };
      }
      return u;
    }));
  }, []);

  return {
    tweets,
    users,
    postTweet,
    deleteTweet,
    editTweet,
    likeTweet,
    commentOnTweet,
    followUser,
    currentUser: CURRENT_USER
  };
};
