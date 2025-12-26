
import React, { useEffect, useState } from 'react';
import { Trend, User } from '../types';
import { geminiService } from '../services/geminiService';
import { MOCK_USERS } from '../constants';
import { Button } from './Button';

export const Widgets: React.FC = () => {
  const [trends, setTrends] = useState<Trend[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTrends = async () => {
      const data = await geminiService.getSmartTrends();
      setTrends(data);
      setIsLoading(false);
    };
    fetchTrends();
  }, []);

  return (
    <div className="hidden lg:flex flex-col gap-4 p-4 sticky top-0 h-screen overflow-y-auto custom-scrollbar">
      <div className="bg-gray-50 rounded-2xl p-4">
        <div className="flex items-center bg-gray-100 rounded-full px-4 py-2 mb-4 group focus-within:bg-white focus-within:ring-1 focus-within:ring-sky-500 transition-all">
          <svg className="text-gray-500 w-5 h-5 mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input 
            type="text" 
            placeholder="Search SkyFeed" 
            className="bg-transparent outline-none w-full text-sm"
          />
        </div>
      </div>

      <div className="bg-gray-50 rounded-2xl overflow-hidden">
        <h2 className="text-xl font-extrabold p-4 pb-2 flex items-center gap-2">
          AI Trends 
          <span className="text-[10px] bg-sky-100 text-sky-600 px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wider">Experimental</span>
        </h2>
        {isLoading ? (
          <div className="p-4 space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="animate-pulse flex flex-col gap-1">
                <div className="h-3 w-20 bg-gray-200 rounded"></div>
                <div className="h-4 w-40 bg-gray-300 rounded"></div>
                <div className="h-3 w-10 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col">
            {trends.map((trend, idx) => (
              <button key={idx} className="px-4 py-3 hover:bg-gray-200/50 transition-colors text-left group">
                <p className="text-xs text-gray-500">{trend.category} · Trending</p>
                <p className="font-bold text-[15px] group-hover:underline">{trend.topic}</p>
                <p className="text-xs text-gray-500">{trend.tweetCount} posts</p>
              </button>
            ))}
            <button className="p-4 text-sky-500 hover:bg-gray-200/50 transition-colors text-sm font-medium">Show more</button>
          </div>
        )}
      </div>

      <div className="bg-gray-50 rounded-2xl overflow-hidden">
        <h2 className="text-xl font-extrabold p-4 pb-2">Who to follow</h2>
        <div className="flex flex-col">
          {MOCK_USERS.map((user) => (
            <div key={user.id} className="flex items-center gap-3 px-4 py-3 hover:bg-gray-200/50 transition-colors cursor-pointer group">
              <img src={user.avatar} alt={user.username} className="w-10 h-10 rounded-full" />
              <div className="flex-1 overflow-hidden">
                <p className="font-bold text-[15px] truncate hover:underline">{user.displayName}</p>
                <p className="text-gray-500 text-sm truncate">@{user.username}</p>
              </div>
              <Button variant="secondary" size="sm" className="bg-gray-900 text-white hover:bg-gray-800">Follow</Button>
            </div>
          ))}
          <button className="p-4 text-sky-500 hover:bg-gray-200/50 transition-colors text-sm font-medium">Show more</button>
        </div>
      </div>

      <footer className="px-4 py-8 text-xs text-gray-500 space-y-2">
         <div className="flex flex-wrap gap-x-4 gap-y-1">
           <a href="#" className="hover:underline">Terms of Service</a>
           <a href="#" className="hover:underline">Privacy Policy</a>
           <a href="#" className="hover:underline">Cookie Policy</a>
           <a href="#" className="hover:underline">Accessibility</a>
           <a href="#" className="hover:underline">Ads info</a>
         </div>
         <p>© 2024 SkyFeed Corp.</p>
      </footer>
    </div>
  );
};
