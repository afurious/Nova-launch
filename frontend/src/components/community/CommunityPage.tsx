import React, { useState } from 'react';
import { ContributorsSection } from './ContributorsSection';
import { ContributorCardProps } from './ContributorCard';

// Mock data for demonstration
const mockContributors: ContributorCardProps[] = [
  {
    username: 'alice_dev',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alice',
    commits: 142,
  },
  {
    username: 'bob_coder',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=bob',
    commits: 89,
  },
  {
    username: 'charlie_tech',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=charlie',
    commits: 67,
  },
  {
    username: 'diana_eng',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=diana',
    commits: 54,
  },
  {
    username: 'eve_prog',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=eve',
    commits: 43,
  },
  {
    username: 'frank_dev',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=frank',
    commits: 38,
  },
  {
    username: 'grace_code',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=grace',
    commits: 29,
  },
  {
    username: 'henry_tech',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=henry',
    commits: 21,
  },
];

export const CommunityPage: React.FC = () => {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className={`min-h-screen bg-bg-base transition-colors duration-300`}>
      <div className="container mx-auto px-4 py-8">
        {/* Theme Toggle Button */}
        <div className="flex justify-end mb-8">
          <button
            onClick={toggleTheme}
            className="bg-bg-elevated shadow-neu-raised-sm rounded-lg px-6 py-3 text-content-primary font-medium hover:shadow-neu-raised transition-all duration-300"
            aria-label="Toggle dark mode"
          >
            {isDark ? '☀️ Light Mode' : '🌙 Dark Mode'}
          </button>
        </div>

        {/* Page Header */}
        <header className="text-center mb-12">
          <h1 className="text-content-primary text-5xl font-bold mb-4">
            Community
          </h1>
          <p className="text-content-secondary text-lg max-w-2xl mx-auto">
            Meet the amazing contributors who make this project possible.
            Thank you for your dedication and hard work!
          </p>
        </header>

        {/* Contributors Section */}
        <ContributorsSection contributors={mockContributors} />
      </div>
    </div>
  );
};
