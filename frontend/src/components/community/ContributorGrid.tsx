import React from 'react';
import { ContributorCard, ContributorCardProps } from './ContributorCard';

export interface ContributorGridProps {
  contributors: ContributorCardProps[];
}

export const ContributorGrid: React.FC<ContributorGridProps> = ({
  contributors,
}) => {
  if (contributors.length === 0) {
    return (
      <div className="text-content-secondary text-center py-8">
        No contributors found.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      {contributors.map((contributor) => (
        <ContributorCard
          key={contributor.username}
          username={contributor.username}
          avatar={contributor.avatar}
          commits={contributor.commits}
        />
      ))}
    </div>
  );
};
