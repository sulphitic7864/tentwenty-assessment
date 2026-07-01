import { NextResponse } from "next/server";
import { getWeeklyEntries } from "../../../../lib/mockData";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ week: string }> }
) {
  const { week } = await params;
  const parsedWeek = Number(week);

  if (Number.isNaN(parsedWeek)) {
    return NextResponse.json({ error: "Invalid week" }, { status: 400 });
  }

  return NextResponse.json(getWeeklyEntries(parsedWeek));
}
