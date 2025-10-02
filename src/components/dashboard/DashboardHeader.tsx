import React from 'react';

interface DashboardHeaderProps {
  userName: string;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({ userName }) => {
  return (
    <div className="mb-8">
      <h1 className="text-4xl font-bold text-forest mb-2">
        Welcome back, {userName}!
      </h1>
      <p className="text-dusty-rose">Track your daily habits and build lasting routines</p>
    </div>
  );
};

export default DashboardHeader;
