import React from 'react';

export interface ContributorCardProps {
  username: string;
  avatar: string;
  commits: number;
}

export const ContributorCard: React.FC<ContributorCardProps> = ({
  username,
  avatar,
  commits,
}) => {
  return (
    <div className="bg-bg-elevated shadow-neu-raised-sm rounded-xl p-4 text-center transition-all duration-300 hover:shadow-neu-raised hover:scale-105">
      <div className="mb-3">
        <img
          src={avatar}
          alt={`${username}'s avatar`}
          className="w-20 h-20 mx-auto rounded-full shadow-neu-sunken-subtle object-cover"
          loading="lazy"
        />
      </div>
      <p className="text-content-primary font-medium mb-1 truncate">
        {username}
      </p>
      <span className="text-theme-primary text-sm font-semibold">
        {commits} {commits === 1 ? 'commit' : 'commits'}
      </span>
    </div>
  );
};
