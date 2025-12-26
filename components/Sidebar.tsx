
import React from 'react';
import { Button } from './Button';
import { CURRENT_USER } from '../constants';

export const Sidebar: React.FC = () => {
  const menuItems = [
    { icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>, label: 'Home', active: true },
    { icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>, label: 'Explore' },
    { icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>, label: 'Notifications' },
    { icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>, label: 'Messages' },
    { icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>, label: 'Profile' },
  ];

  return (
    <aside className="fixed bottom-0 left-0 w-full h-16 md:h-screen md:w-64 lg:w-72 bg-white border-t md:border-t-0 md:border-r border-gray-100 px-4 py-3 flex md:flex-col justify-around md:justify-start gap-4 z-50">
      <div className="hidden md:flex p-3 mb-2">
         <svg className="text-sky-500" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17.5 19c.7 0 1.2-.6 1.2-1.2V6.2c0-.7-.5-1.2-1.2-1.2h-11c-.7 0-1.2.5-1.2 1.2v11.6c0 .6.5 1.2 1.2 1.2h11Z"/><path d="m11 10 3-3 3 3"/><path d="m11 14 3 3 3-3"/></svg>
      </div>
      
      {menuItems.map((item, idx) => (
        <button 
          key={idx} 
          className={`flex items-center gap-4 p-3 rounded-full hover:bg-gray-100 transition-colors w-full ${item.active ? 'font-bold' : ''}`}
        >
          {item.icon}
          <span className="hidden md:block text-xl">{item.label}</span>
        </button>
      ))}

      <div className="hidden md:block mt-4">
        <Button className="w-full py-4 text-lg">Post</Button>
      </div>

      <div className="hidden md:flex mt-auto mb-4 items-center gap-3 p-3 rounded-full hover:bg-gray-100 transition-colors cursor-pointer">
        <img src={CURRENT_USER.avatar} alt="Avatar" className="w-10 h-10 rounded-full" />
        <div className="hidden lg:block overflow-hidden">
          <p className="font-bold truncate">{CURRENT_USER.displayName}</p>
          <p className="text-gray-500 text-sm truncate">@{CURRENT_USER.username}</p>
        </div>
      </div>
    </aside>
  );
};
