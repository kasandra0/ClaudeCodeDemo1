import React from 'react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  colorScheme: 'forest' | 'sage' | 'orange';
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon, colorScheme }) => {
  const colorClasses = {
    forest: {
      text: 'text-forest',
      bg: 'bg-forest-100',
    },
    sage: {
      text: 'text-sage-700',
      bg: 'bg-sage-100',
    },
    orange: {
      text: 'text-orange-700',
      bg: 'bg-orange-100',
    },
  };

  const colors = colorClasses[colorScheme];

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-olive">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-dusty-rose">{title}</p>
          <p className={`text-3xl font-bold ${colors.text} mt-2`}>
            {value}
          </p>
        </div>
        <div className={`w-12 h-12 ${colors.bg} rounded-full flex items-center justify-center`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
