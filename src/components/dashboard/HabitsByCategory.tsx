import React from 'react';
import { HabitWithStatus } from '../../types/habit';
import { groupHabitsByCategory } from '../../utils/habitHelpers';
import CategoryGroup from './CategoryGroup';

interface HabitsByCategoryProps {
  habits: HabitWithStatus[];
}

const HabitsByCategory: React.FC<HabitsByCategoryProps> = ({ habits }) => {
  const groupedHabits = groupHabitsByCategory(habits);

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-olive">
      <h2 className="text-2xl font-semibold text-forest mb-6">Habits by Category</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.entries(groupedHabits).map(([category, categoryHabits]) => (
          <CategoryGroup key={category} category={category} habits={categoryHabits} />
        ))}
      </div>
    </div>
  );
};

export default HabitsByCategory;
