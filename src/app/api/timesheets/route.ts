import { NextResponse } from "next/server";
import { getWeeklyTimesheets } from "../../../lib/mockData";

export async function GET() {
  return NextResponse.json(getWeeklyTimesheets());
}
