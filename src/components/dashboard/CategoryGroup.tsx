import React from 'react';
import { HabitWithStatus } from '../../types/habit';
import { getCategoryTextColor } from '../../utils/habitHelpers';

interface CategoryGroupProps {
  category: string;
  habits: HabitWithStatus[];
}

const CategoryGroup: React.FC<CategoryGroupProps> = ({ category, habits }) => {
  return (
    <div className="border border-olive rounded-lg p-4 bg-white">
      <h3 className={`font-semibold mb-3 pb-2 border-b border-olive ${getCategoryTextColor(category)}`}>
        {category} ({habits.length})
      </h3>
      <ul className="space-y-2">
        {habits.map(habit => (
          <li key={habit.id} className="flex items-center space-x-2 text-sm">
            <span className={habit.completedToday ? 'text-sage' : 'text-dusty-rose'}>
              {habit.completedToday ? '✓' : '○'}
            </span>
            <span className="text-forest">{habit.name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CategoryGroup;
