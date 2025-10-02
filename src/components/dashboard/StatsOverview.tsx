import React from 'react';
import StatsCard from './StatsCard';

interface StatsOverviewProps {
  completedToday: number;
  totalHabits: number;
  totalCheckIns: number;
}

const StatsOverview: React.FC<StatsOverviewProps> = ({ completedToday, totalHabits, totalCheckIns }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <StatsCard
        title="Completed Today"
        value={`${completedToday}/${totalHabits}`}
        colorScheme="forest"
        icon={
          <svg className="w-6 h-6 text-forest" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        }
      />

      <StatsCard
        title="Total Check-ins"
        value={totalCheckIns}
        colorScheme="sage"
        icon={
          <svg className="w-6 h-6 text-sage-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        }
      />

      <StatsCard
        title="Active Habits"
        value={totalHabits}
        colorScheme="orange"
        icon={
          <svg className="w-6 h-6 text-orange-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        }
      />
    </div>
  );
};

export default StatsOverview;
