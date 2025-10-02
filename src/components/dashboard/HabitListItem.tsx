import React from 'react';
import { HabitWithStatus } from '../../types/habit';
import { getCategoryColor } from '../../utils/habitHelpers';

interface HabitListItemProps {
  habit: HabitWithStatus;
}

const HabitListItem: React.FC<HabitListItemProps> = ({ habit }) => {
  return (
    <div
      className={`border-2 rounded-lg p-5 transition-all ${
        habit.completedToday
          ? 'border-sage bg-sage-50'
          : 'border-olive bg-white hover:border-forest'
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-4 flex-1">
          <button
            className={`mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
              habit.completedToday
                ? 'bg-sage border-sage'
                : 'border-olive hover:border-forest'
            }`}
          >
            {habit.completedToday && (
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            )}
          </button>

          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <h3 className="text-lg font-semibold text-forest">{habit.name}</h3>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(habit.category)}`}>
                {habit.category}
              </span>
            </div>
            {habit.description && (
              <p className="text-sm text-dusty-rose mb-3">{habit.description}</p>
            )}
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <span className="text-dusty-rose">🔥 Streak:</span>
                <span className="font-semibold text-orange-700">{habit.streak} days</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-dusty-rose">📊 7-Day Rate:</span>
                <span className="font-semibold text-sage-700">{habit.completionRate}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HabitListItem;
