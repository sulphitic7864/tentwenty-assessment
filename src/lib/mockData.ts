export type TimesheetStatus = "Completed" | "Incomplete" | "Missing";

export interface TimesheetSummary {
  week: number;
  date: string;
  status: TimesheetStatus;
  action: "View" | "Update" | "Create";
}

export interface TimesheetTask {
  id: number;
  project: string;
  hours: number;
}

export interface WeeklyEntryDay {
  date: string;
  fullDate: string;
  tasks: TimesheetTask[];
}

const weeklyTimesheets: TimesheetSummary[] = [
  { week: 1, date: "1 - 5 January, 2024", status: "Completed", action: "View" },
  { week: 2, date: "8 - 12 January, 2024", status: "Completed", action: "View" },
  { week: 3, date: "15 - 19 January, 2024", status: "Incomplete", action: "Update" },
  { week: 4, date: "22 - 26 January, 2024", status: "Completed", action: "View" },
  { week: 5, date: "28 January - 1 February, 2024", status: "Missing", action: "Create" },
];

const weeklyEntriesByWeek: Record<number, WeeklyEntryDay[]> = {
  1: [
    { date: "Jan 21", fullDate: "21 January, 2024", tasks: [{ id: 1, project: "Homepage Development", hours: 4 }] },
    { date: "Jan 22", fullDate: "22 January, 2024", tasks: [{ id: 2, project: "Homepage Development", hours: 4 }] },
  ],
  2: [
    { date: "Jan 28", fullDate: "28 January, 2024", tasks: [{ id: 3, project: "Sprint Planning", hours: 6 }] },
    { date: "Jan 29", fullDate: "29 January, 2024", tasks: [{ id: 4, project: "Sprint Planning", hours: 5 }] },
  ],
  3: [
    { date: "Feb 4", fullDate: "4 February, 2024", tasks: [{ id: 5, project: "Requirements Review", hours: 4 }] },
    { date: "Feb 5", fullDate: "5 February, 2024", tasks: [{ id: 6, project: "Requirements Review", hours: 3 }] },
  ],
  4: [
    { date: "Feb 11", fullDate: "11 February, 2024", tasks: [{ id: 7, project: "Dashboard Polish", hours: 5 }] },
    { date: "Feb 12", fullDate: "12 February, 2024", tasks: [{ id: 8, project: "Dashboard Polish", hours: 4 }] },
  ],
  5: [
    { date: "Feb 18", fullDate: "18 February, 2024", tasks: [{ id: 9, project: "Client Review", hours: 7 }] },
    { date: "Feb 19", fullDate: "19 February, 2024", tasks: [{ id: 10, project: "Client Review", hours: 4 }] },
  ],
};

export function getWeeklyTimesheets(): TimesheetSummary[] {
  return weeklyTimesheets.map((item) => ({ ...item }));
}

export function getWeeklyEntries(week: number): WeeklyEntryDay[] {
  const entries = weeklyEntriesByWeek[week];
  if (!entries) {
    return [];
  }

  return entries.map((day) => ({
    ...day,
    tasks: day.tasks.map((task) => ({ ...task })),
  }));
}

export function addWeeklyEntry(week: number, dayDate: string, taskData: { project: string; hours: number }) {
  const entries = weeklyEntriesByWeek[week];
  if (!entries) {
    return [];
  }

  const day = entries.find((item) => item.date === dayDate);
  if (!day) {
    return getWeeklyEntries(week);
  }

  const nextId = Math.max(...day.tasks.map((task) => task.id), 0) + 1;
  day.tasks.push({ id: nextId, project: taskData.project, hours: taskData.hours });

  return getWeeklyEntries(week);
}

export function updateWeeklyEntry(week: number, entryId: number, dayDate: string, taskData: { project: string; hours: number }) {
  const entries = weeklyEntriesByWeek[week];
  if (!entries) {
    return [];
  }

  const day = entries.find((item) => item.date === dayDate);
  if (!day) {
    return getWeeklyEntries(week);
  }

  day.tasks = day.tasks.map((task) =>
    task.id === entryId ? { ...task, project: taskData.project, hours: taskData.hours } : task
  );

  return getWeeklyEntries(week);
}

export function deleteWeeklyEntry(week: number, entryId: number, dayDate: string) {
  const entries = weeklyEntriesByWeek[week];
  if (!entries) {
    return [];
  }

  const day = entries.find((item) => item.date === dayDate);
  if (!day) {
    return getWeeklyEntries(week);
  }

  day.tasks = day.tasks.filter((task) => task.id !== entryId);

  return getWeeklyEntries(week);
}
