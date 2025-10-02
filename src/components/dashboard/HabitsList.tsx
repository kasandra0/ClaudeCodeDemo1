import React from 'react';
import { HabitWithStatus } from '../../types/habit';
import HabitListItem from './HabitListItem';

interface HabitsListProps {
  habits: HabitWithStatus[];
  selectedDate: string;
}

const HabitsList: React.FC<HabitsListProps> = ({ habits, selectedDate }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8 border border-olive">
      <h2 className="text-2xl font-semibold text-forest mb-4">
        Today's Habits - {new Date(selectedDate).toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        })}
      </h2>

      <div className="space-y-4">
        {habits.map((habit) => (
          <HabitListItem key={habit.id} habit={habit} />
        ))}
      </div>
    </div>
  );
};

export default HabitsList;
