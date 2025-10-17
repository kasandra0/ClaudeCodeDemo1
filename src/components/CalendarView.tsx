import React from 'react';
import { sampleHabits, sampleLogEntries } from '../data/sampleData';
import NavigationBar from './NavigationBar';
import { SidebarProvider, SidebarTrigger } from "./ui/sidebar";
import { AppSidebar } from "./app-sidebar";

const CalendarView: React.FC = () => {
  // Generate last 30 days
  const generateLast30Days = () => {
    const days = [];
    const today = new Date('2025-10-01');

    for (let i = 29; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      days.push(date);
    }
    return days;
  };

  const last30Days = generateLast30Days();

  // Calculate completion percentage for each day
  const getDayCompletionData = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    const logsForDay = sampleLogEntries.filter(log => log.date === dateStr);

    // Get habits that existed on this date
    const activeHabits = sampleHabits.filter(habit => {
      const habitCreated = new Date(habit.created_at);
      return habitCreated <= date;
    });

    if (activeHabits.length === 0) return { percentage: 0, completed: 0, total: 0 };

    const completed = logsForDay.filter(log => log.completed).length;
    const total = activeHabits.length;
    const percentage = Math.round((completed / total) * 100);

    return { percentage, completed, total };
  };

  // Get color intensity based on completion percentage
  const getHeatmapColor = (percentage: number) => {
    if (percentage === 0) return 'bg-cream border border-olive-200';
    if (percentage < 40) return 'bg-olive';
    if (percentage < 70) return 'bg-yellow-green';
    if (percentage < 100) return 'bg-sage';
    return 'bg-forest';
  };

  // Group days by week
  const groupByWeek = (days: Date[]) => {
    const weeks: Date[][] = [];
    let currentWeek: Date[] = [];

    days.forEach((day, index) => {
      currentWeek.push(day);
      if (currentWeek.length === 7 || index === days.length - 1) {
        weeks.push([...currentWeek]);
        currentWeek = [];
      }
    });

    return weeks;
  };

  const weeks = groupByWeek(last30Days);

  return (
    <>
    <div className="min-h-screen bg-cream p-6">
      <SidebarProvider>
        <AppSidebar />
        <SidebarTrigger className="z-50 p-2 bg-forest text-cream rounded-md hover:bg-sage transition" />
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6 border border-olive">
          <h2 className="text-2xl font-semibold text-forest mb-6">
            30-Day Progress Calendar
          </h2>

          {/* Legend */}
          <div className="mb-6 flex items-center space-x-6 text-sm">
            <span className="text-forest font-medium">Completion:</span>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-cream border border-olive-200"></div>
              <span className="text-dusty-rose">0%</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-olive border border-olive"></div>
              <span className="text-dusty-rose">1-39%</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-yellow-green border border-yellow-green"></div>
              <span className="text-dusty-rose">40-69%</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-sage border border-sage"></div>
              <span className="text-dusty-rose">70-99%</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-forest border border-forest"></div>
              <span className="text-dusty-rose">100%</span>
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="space-y-2">
            {weeks.map((week, weekIndex) => (
              <div key={weekIndex} className="flex space-x-2">
                {week.map((day, dayIndex) => {
                  const data = getDayCompletionData(day);
                  const colorClass = getHeatmapColor(data.percentage);

                  return (
                    <div
                      key={dayIndex}
                      className="flex-1 group relative"
                    >
                      <div
                        className={`${colorClass} rounded p-3 cursor-pointer hover:scale-105 transition-transform`}
                      >
                        <div className="text-xs font-medium text-forest mb-1">
                          {day.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </div>
                        <div className="text-xs text-forest-700">
                          {data.completed}/{data.total}
                        </div>
                      </div>

                      {/* Tooltip */}
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 hidden group-hover:block z-10">
                        <div className="bg-forest text-cream text-xs rounded py-2 px-3 whitespace-nowrap">
                          <div className="font-semibold mb-1">
                            {day.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                          </div>
                          <div>{data.completed} of {data.total} habits completed</div>
                          <div className="font-semibold">{data.percentage}% completion</div>
                          <div className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-1">
                            <div className="border-4 border-transparent border-t-forest"></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Summary Stats */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-orange-50 rounded-lg p-4 border border-orange">
              <p className="text-sm text-dusty-rose mb-1">Best Day</p>
              <p className="text-2xl font-bold text-orange-700">
                {Math.max(...last30Days.map(d => getDayCompletionData(d).percentage))}%
              </p>
            </div>
            <div className="bg-sage-50 rounded-lg p-4 border border-sage">
              <p className="text-sm text-dusty-rose mb-1">Average Completion</p>
              <p className="text-2xl font-bold text-sage-700">
                {Math.round(
                  last30Days.reduce((sum, d) => sum + getDayCompletionData(d).percentage, 0) / last30Days.length
                )}%
              </p>
            </div>
            <div className="bg-forest-50 rounded-lg p-4 border border-forest">
              <p className="text-sm text-dusty-rose mb-1">Perfect Days</p>
              <p className="text-2xl font-bold text-forest">
                {last30Days.filter(d => getDayCompletionData(d).percentage === 100).length}
              </p>
            </div>
          </div>
        </div>

        {/* Habit Details */}
        <div className="bg-white rounded-lg shadow-md p-6 mt-6 border border-olive">
          <h3 className="text-xl font-semibold text-forest mb-4">Individual Habit Progress</h3>
          <div className="space-y-4">
            {sampleHabits.map(habit => {
              const habitLogs = sampleLogEntries.filter(log => log.habit_id === habit.id);
              const completedLogs = habitLogs.filter(log => log.completed).length;
              const totalLogs = habitLogs.length;
              const completionRate = totalLogs > 0 ? Math.round((completedLogs / totalLogs) * 100) : 0;

              return (
                <div key={habit.id} className="border border-olive rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-forest">{habit.name}</h4>
                    <span className="text-sm font-semibold text-sage-700">{completionRate}%</span>
                  </div>
                  <div className="w-full bg-olive-100 rounded-full h-3">
                    <div
                      className="bg-sage h-3 rounded-full transition-all"
                      style={{ width: `${completionRate}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-dusty-rose mt-1">
                    {completedLogs} completed out of {totalLogs} days
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      </SidebarProvider>
    </div>
    </>
  );
};

export default CalendarView;
