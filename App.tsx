
import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Widgets } from './components/Widgets';
import { TweetComposer } from './components/TweetComposer';
import { TweetCard } from './components/TweetCard';
import { useTwitter } from './hooks/useTwitter';

const App: React.FC = () => {
  const { 
    tweets, 
    users, 
    postTweet, 
    deleteTweet, 
    editTweet, 
    likeTweet, 
    commentOnTweet 
  } = useTwitter();

  const [activeTab, setActiveTab] = useState<'for-you' | 'following'>('for-you');

  const filteredTweets = activeTab === 'for-you' 
    ? tweets 
    : tweets.filter(t => {
        const currentUser = users.find(u => u.isMe);
        return currentUser?.following.includes(t.userId) || t.userId === currentUser?.id;
      });

  return (
    <div className="max-w-[1300px] mx-auto flex min-h-screen bg-white">
      {/* Navigation */}
      <Sidebar />

      {/* Main Content Area */}
      <main className="flex-1 border-r border-gray-100 mb-16 md:mb-0 md:ml-64 lg:ml-72 min-w-0">
        <header className="sticky top-0 bg-white/80 backdrop-blur-md z-40 border-b border-gray-100">
          <div className="px-4 py-3">
            <h1 className="text-xl font-bold">Home</h1>
          </div>
          <div className="flex w-full">
            <button 
              onClick={() => setActiveTab('for-you')}
              className="flex-1 py-4 hover:bg-gray-100 transition-colors relative"
            >
              <span className={`font-medium ${activeTab === 'for-you' ? 'text-gray-900' : 'text-gray-500'}`}>For you</span>
              {activeTab === 'for-you' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-sky-500 rounded-full" />}
            </button>
            <button 
              onClick={() => setActiveTab('following')}
              className="flex-1 py-4 hover:bg-gray-100 transition-colors relative"
            >
              <span className={`font-medium ${activeTab === 'following' ? 'text-gray-900' : 'text-gray-500'}`}>Following</span>
              {activeTab === 'following' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-sky-500 rounded-full" />}
            </button>
          </div>
        </header>

        <TweetComposer onPost={postTweet} />

        <div className="flex flex-col">
          {filteredTweets.length > 0 ? (
            filteredTweets.map(tweet => {
              const author = users.find(u => u.id === tweet.userId) || users[0];
              return (
                <TweetCard 
                  key={tweet.id} 
                  tweet={tweet} 
                  author={author}
                  onLike={likeTweet}
                  onDelete={deleteTweet}
                  onComment={commentOnTweet}
                  onEdit={editTweet}
                />
              );
            })
          ) : (
            <div className="p-12 text-center">
              <h3 className="text-2xl font-bold mb-2">Welcome to SkyFeed!</h3>
              <p className="text-gray-500">Your timeline looks a bit empty. Start following people or post something to see updates.</p>
            </div>
          )}
        </div>
      </main>

      {/* Widgets Area */}
      <div className="hidden lg:block w-80 xl:w-96">
        <Widgets />
      </div>
    </div>
  );
};

export default App;
