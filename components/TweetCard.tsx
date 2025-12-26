
import React, { useState } from 'react';
import { Tweet, User, Comment } from '../types';
import { Button } from './Button';
import { CURRENT_USER } from '../constants';

interface TweetCardProps {
  tweet: Tweet;
  author: User;
  onLike: (id: string) => void;
  onDelete: (id: string) => void;
  onComment: (tweetId: string, content: string) => void;
  onEdit: (tweetId: string, content: string) => void;
}

export const TweetCard: React.FC<TweetCardProps> = ({ 
  tweet, 
  author, 
  onLike, 
  onDelete, 
  onComment,
  onEdit
}) => {
  const [isCommenting, setIsCommenting] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [editText, setEditText] = useState(tweet.content);
  const [showComments, setShowComments] = useState(false);

  const isLiked = tweet.likedBy.includes(CURRENT_USER.id);
  const timeAgo = new Date(tweet.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const handlePostComment = () => {
    if (commentText.trim()) {
      onComment(tweet.id, commentText);
      setCommentText('');
      setIsCommenting(false);
      setShowComments(true);
    }
  };

  const handleSaveEdit = () => {
    if (editText.trim() && editText !== tweet.content) {
      onEdit(tweet.id, editText);
    }
    setIsEditing(false);
  };

  return (
    <div className="p-4 border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
      <div className="flex gap-4">
        <img src={author.avatar} alt={author.username} className="w-12 h-12 rounded-full flex-shrink-0" />
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-1">
              <span className="font-bold hover:underline cursor-pointer">{author.displayName}</span>
              <span className="text-gray-500 text-sm">@{author.username}</span>
              <span className="text-gray-500 text-sm">· {timeAgo}</span>
            </div>
            {author.id === CURRENT_USER.id && (
              <div className="flex gap-1">
                <button onClick={() => setIsEditing(!isEditing)} className="p-2 text-gray-400 hover:text-sky-500 hover:bg-sky-50 rounded-full transition-colors">
                   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>
                </button>
                <button onClick={() => onDelete(tweet.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors">
                   <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
                </button>
              </div>
            )}
          </div>

          {isEditing ? (
            <div className="mt-2">
              <textarea 
                className="w-full p-2 border border-sky-200 rounded-lg outline-none"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />
              <div className="flex justify-end gap-2 mt-2">
                <Button variant="ghost" size="sm" onClick={() => setIsEditing(false)}>Cancel</Button>
                <Button size="sm" onClick={handleSaveEdit}>Save</Button>
              </div>
            </div>
          ) : (
            <p className="mt-1 text-[15px] leading-normal whitespace-pre-wrap">{tweet.content}</p>
          )}

          <div className="flex justify-between max-w-md mt-3 text-gray-500">
            <button 
              onClick={() => setIsCommenting(!isCommenting)}
              className="flex items-center gap-2 group hover:text-sky-500 transition-colors"
            >
              <div className="p-2 group-hover:bg-sky-50 rounded-full transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              </div>
              <span className="text-sm">{tweet.comments.length}</span>
            </button>
            <button 
              className="flex items-center gap-2 group hover:text-emerald-500 transition-colors"
            >
              <div className="p-2 group-hover:bg-emerald-50 rounded-full transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>
              </div>
              <span className="text-sm">12</span>
            </button>
            <button 
              onClick={() => onLike(tweet.id)}
              className={`flex items-center gap-2 group hover:text-rose-500 transition-colors ${isLiked ? 'text-rose-500' : ''}`}
            >
              <div className="p-2 group-hover:bg-rose-50 rounded-full transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill={isLiked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
              </div>
              <span className="text-sm">{tweet.likedBy.length}</span>
            </button>
            <button className="flex items-center gap-2 group hover:text-sky-500 transition-colors">
              <div className="p-2 group-hover:bg-sky-50 rounded-full transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" x2="12" y1="2" y2="15"/></svg>
              </div>
            </button>
          </div>

          {isCommenting && (
            <div className="mt-4 flex gap-2">
              <input 
                autoFocus
                type="text" 
                placeholder="Post your reply" 
                className="flex-1 border-b border-gray-200 outline-none py-1 focus:border-sky-500 transition-colors"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
              />
              <Button size="sm" onClick={handlePostComment} disabled={!commentText.trim()}>Reply</Button>
            </div>
          )}

          {tweet.comments.length > 0 && !showComments && (
             <button 
              onClick={() => setShowComments(true)}
              className="mt-2 text-sky-500 text-sm font-medium hover:underline"
             >
               Show {tweet.comments.length} replies
             </button>
          )}

          {showComments && (
            <div className="mt-4 space-y-3 border-l-2 border-gray-100 ml-2 pl-4">
              {tweet.comments.map(comment => (
                <div key={comment.id} className="flex gap-2">
                   <div className="font-bold text-sm">@{CURRENT_USER.username}</div>
                   <div className="text-sm text-gray-700">{comment.content}</div>
                </div>
              ))}
              <button 
                onClick={() => setShowComments(false)}
                className="text-gray-400 text-xs hover:underline pt-2"
              >
                Hide replies
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
