import React, { useState } from "react";
import {
  sampleUser,
  sampleHabits,
  sampleLogEntries,
  calculateStreak,
  calculateCompletionRate,
} from "../data/sampleData";
import { HabitWithStatus } from "../types/habit";
import DashboardHeader from "./dashboard/DashboardHeader";
import StatsOverview from "./dashboard/StatsOverview";
import HabitsList from "./dashboard/HabitsList";
import HabitsByCategory from "./dashboard/HabitsByCategory";
import { SidebarProvider, SidebarTrigger } from "./ui/sidebar";
import { AppSidebar } from "./app-sidebar";
import NavigationBar from "./NavigationBar";

const Dashboard: React.FC = () => {
  const [selectedDate] = useState<string>("2025-10-01");

  // Get today's log entries
  const todayLogs = sampleLogEntries.filter((log) => log.date === selectedDate);

  // Get habits with their completion status for today
  const habitsWithStatus: HabitWithStatus[] = sampleHabits.map((habit) => {
    const todayLog = todayLogs.find((log) => log.habit_id === habit.id);
    return {
      ...habit,
      completedToday: todayLog?.completed || false,
      streak: calculateStreak(habit.id),
      completionRate: calculateCompletionRate(habit.id),
    };
  });

  // Calculate overall statistics
  const totalCheckIns = sampleLogEntries.filter((log) => log.completed).length;
  const totalHabits = sampleHabits.length;
  const completedToday = habitsWithStatus.filter(
    (h) => h.completedToday
  ).length;

  return (
    <div className="min-h-screen bg-cream p-6">
      <SidebarProvider>
        <AppSidebar />
        <SidebarTrigger className="z-50 p-2 bg-forest text-cream rounded-md hover:bg-sage transition" />
        <div className="max-w-6xl mx-auto">
          <DashboardHeader userName={sampleUser.name} />

          <StatsOverview
            completedToday={completedToday}
            totalHabits={totalHabits}
            totalCheckIns={totalCheckIns}
          />

          <HabitsList habits={habitsWithStatus} selectedDate={selectedDate} />

          <HabitsByCategory habits={habitsWithStatus} />
        </div>
      </SidebarProvider>
    </div>
  );
};

export default Dashboard;
