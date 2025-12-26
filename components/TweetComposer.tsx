
import React, { useState } from 'react';
import { Button } from './Button';
import { geminiService } from '../services/geminiService';
import { CURRENT_USER } from '../constants';

interface TweetComposerProps {
  onPost: (content: string) => void;
}

export const TweetComposer: React.FC<TweetComposerProps> = ({ onPost }) => {
  const [content, setContent] = useState('');
  const [isRefining, setIsRefining] = useState(false);

  const handlePost = () => {
    if (content.trim()) {
      onPost(content);
      setContent('');
    }
  };

  const handleRefine = async () => {
    if (!content.trim()) return;
    setIsRefining(true);
    const refined = await geminiService.helpRefineTweet(content);
    setContent(refined);
    setIsRefining(false);
  };

  return (
    <div className="p-4 border-b border-gray-100 bg-white">
      <div className="flex gap-4">
        <img src={CURRENT_USER.avatar} alt="Avatar" className="w-12 h-12 rounded-full flex-shrink-0" />
        <div className="flex-1">
          <textarea
            className="w-full text-xl outline-none resize-none min-h-[100px] py-2"
            placeholder="What's happening?!"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <div className="flex justify-between items-center mt-2 border-t border-gray-50 pt-3">
            <div className="flex gap-2 text-sky-500">
               {/* Mock icons for attachments */}
               <button className="p-2 hover:bg-sky-50 rounded-full transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>
               </button>
               <button 
                  onClick={handleRefine}
                  disabled={!content || isRefining}
                  className="flex items-center gap-1.5 px-3 py-1 hover:bg-sky-50 rounded-full transition-colors text-sm font-medium"
               >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={isRefining ? 'animate-pulse' : ''}><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>
                  {isRefining ? 'Thinking...' : 'AI Refine'}
               </button>
            </div>
            <Button 
              onClick={handlePost} 
              disabled={!content.trim() || content.length > 280}
              className="px-6"
            >
              Post
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
