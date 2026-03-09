import React from 'react';
import { ContributorGrid } from './ContributorGrid';
import { ContributorCardProps } from './ContributorCard';

export interface ContributorsSectionProps {
  contributors: ContributorCardProps[];
  title?: string;
  className?: string;
}

export const ContributorsSection: React.FC<ContributorsSectionProps> = ({
  contributors,
  title = 'Contributors',
  className = '',
}) => {
  return (
    <section className={`py-8 ${className}`}>
      <h2 className="text-content-primary text-3xl font-bold mb-6 text-center">
        {title}
      </h2>
      <ContributorGrid contributors={contributors} />
    </section>
  );
};
