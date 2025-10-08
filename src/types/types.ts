export interface User {
  id: string;
  email: string;
  password_hash: string;
  name: string;
  timezone: string;
  created_at: string;
  updated_at: string;
}

export interface Habit {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  category: 'Health' | 'Productivity' | 'Fitness' | 'Learning' | 'Other';
  frequency: 'daily';
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface LogEntry {
  id: string;
  habit_id: string;
  date: string;
  completed: boolean;
  created_at: string;
  updated_at: string;
}
