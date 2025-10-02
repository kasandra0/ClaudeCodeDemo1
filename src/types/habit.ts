export interface HabitWithStatus {
  id: string;
  name: string;
  description?: string | null;
  category: string;
  completedToday: boolean;
  streak: number;
  completionRate: number;
}
