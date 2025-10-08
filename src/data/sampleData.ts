// Sample data following the Rootine Habit Tracker data models
import type { User, Habit, LogEntry } from '../types/types';

// Sample User
export const sampleUser: User = {
  id: 'user-001-uuid',
  email: 'sarah.johnson@example.com',
  password_hash: '$2b$10$abcdefghijklmnopqrstuvwxyz123456789',
  name: 'Sarah Johnson',
  timezone: 'America/New_York',
  created_at: '2025-09-01T10:00:00Z',
  updated_at: '2025-09-01T10:00:00Z',
};

// Sample Habits
export const sampleHabits: Habit[] = [
  {
    id: 'habit-001-uuid',
    user_id: 'user-001-uuid',
    name: 'Morning Meditation',
    description: '10 minutes of mindfulness meditation',
    category: 'Health',
    frequency: 'daily',
    is_active: true,
    created_at: '2025-09-01T10:30:00Z',
    updated_at: '2025-09-01T10:30:00Z',
  },
  {
    id: 'habit-002-uuid',
    user_id: 'user-001-uuid',
    name: 'Read for 30 minutes',
    description: 'Read books or articles to expand knowledge',
    category: 'Learning',
    frequency: 'daily',
    is_active: true,
    created_at: '2025-09-01T10:35:00Z',
    updated_at: '2025-09-01T10:35:00Z',
  },
  {
    id: 'habit-003-uuid',
    user_id: 'user-001-uuid',
    name: 'Workout Session',
    description: null,
    category: 'Fitness',
    frequency: 'daily',
    is_active: true,
    created_at: '2025-09-05T08:00:00Z',
    updated_at: '2025-09-05T08:00:00Z',
  },
  {
    id: 'habit-004-uuid',
    user_id: 'user-001-uuid',
    name: 'Write in Journal',
    description: 'Reflect on the day and gratitude practice',
    category: 'Productivity',
    frequency: 'daily',
    is_active: true,
    created_at: '2025-09-08T20:00:00Z',
    updated_at: '2025-09-08T20:00:00Z',
  },
  {
    id: 'habit-005-uuid',
    user_id: 'user-001-uuid',
    name: 'Drink 8 Glasses of Water',
    description: 'Stay hydrated throughout the day',
    category: 'Health',
    frequency: 'daily',
    is_active: true,
    created_at: '2025-09-10T09:00:00Z',
    updated_at: '2025-09-10T09:00:00Z',
  },
  {
    id: 'habit-006-uuid',
    user_id: 'user-001-uuid',
    name: 'Practice Guitar',
    description: 'Practice scales and songs for 20 minutes',
    category: 'Learning',
    frequency: 'daily',
    is_active: true,
    created_at: '2025-09-15T18:00:00Z',
    updated_at: '2025-09-15T18:00:00Z',
  },
];

// Helper function to generate log entries for the last 30 days
const generateLogEntries = (): LogEntry[] => {
  const entries: LogEntry[] = [];
  const today = new Date('2025-10-01');

  sampleHabits.forEach((habit) => {
    const habitStartDate = new Date(habit.created_at);

    // Generate entries for 30 days or since habit creation, whichever is shorter
    for (let i = 0; i < 30; i++) {
      const currentDate = new Date(today);
      currentDate.setDate(currentDate.getDate() - i);

      // Only create entries if habit existed on that date
      if (currentDate >= habitStartDate) {
        // Simulate realistic completion patterns (not 100% perfect)
        const completionRate = Math.random();
        let completed = false;

        // Different habits have different completion rates
        if (habit.category === 'Health') {
          completed = completionRate > 0.15; // 85% completion
        } else if (habit.category === 'Fitness') {
          completed = completionRate > 0.25; // 75% completion
        } else if (habit.category === 'Learning') {
          completed = completionRate > 0.30; // 70% completion
        } else {
          completed = completionRate > 0.20; // 80% completion
        }

        entries.push({
          id: `log-${habit.id}-${currentDate.toISOString().split('T')[0]}`,
          habit_id: habit.id,
          date: currentDate.toISOString().split('T')[0],
          completed,
          created_at: currentDate.toISOString(),
          updated_at: currentDate.toISOString(),
        });
      }
    }
  });

  return entries;
};

export const sampleLogEntries: LogEntry[] = generateLogEntries();

// Helper function to calculate current streak
export const calculateStreak = (habitId: string): number => {
  const habitLogs = sampleLogEntries
    .filter(log => log.habit_id === habitId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  let streak = 0;
  const today = new Date('2025-10-01');

  for (let i = 0; i < habitLogs.length; i++) {
    const logDate = new Date(habitLogs[i].date);
    const expectedDate = new Date(today);
    expectedDate.setDate(expectedDate.getDate() - i);

    if (logDate.toISOString().split('T')[0] === expectedDate.toISOString().split('T')[0] && habitLogs[i].completed) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
};

// Helper function to calculate completion rate for last 7 days
export const calculateCompletionRate = (habitId: string): number => {
  const today = new Date('2025-10-01');
  const sevenDaysAgo = new Date(today);
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  const recentLogs = sampleLogEntries.filter(log => {
    const logDate = new Date(log.date);
    return log.habit_id === habitId && logDate >= sevenDaysAgo && logDate <= today;
  });

  if (recentLogs.length === 0) return 0;

  const completedCount = recentLogs.filter(log => log.completed).length;
  return Math.round((completedCount / recentLogs.length) * 100);
};
