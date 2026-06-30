export interface Timesheet {
  week: number;
  date: string;
  status: "Completed" | "Incomplete" | "Missing";
  action: string;
}