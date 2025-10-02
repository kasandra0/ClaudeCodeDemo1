import { HabitWithStatus } from '../types/habit';

export const getCategoryColor = (category: string): string => {
  const colors: Record<string, string> = {
    Health: 'bg-sage-100 text-sage-700',
    Productivity: 'bg-yellow-green-100 text-yellow-green-700',
    Fitness: 'bg-forest-100 text-forest-700',
    Learning: 'bg-orange-100 text-orange-700',
    Other: 'bg-olive-100 text-olive-700',
  };
  return colors[category] || colors.Other;
};

export const getCategoryTextColor = (category: string): string => {
  const colors: Record<string, string> = {
    Health: 'text-sage-700',
    Productivity: 'text-yellow-green-700',
    Fitness: 'text-forest-700',
    Learning: 'text-orange-700',
    Other: 'text-olive-700',
  };
  return colors[category] || colors.Other;
};

export const groupHabitsByCategory = (habits: HabitWithStatus[]): Record<string, HabitWithStatus[]> => {
  return habits.reduce((acc, habit) => {
    if (!acc[habit.category]) {
      acc[habit.category] = [];
    }
    acc[habit.category].push(habit);
    return acc;
  }, {} as Record<string, HabitWithStatus[]>);
};
