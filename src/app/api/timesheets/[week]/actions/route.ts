import { NextResponse } from "next/server";
import { addWeeklyEntry, deleteWeeklyEntry, updateWeeklyEntry } from "../../../../../lib/mockData";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ week: string }> }
) {
  const { week } = await params;
  const parsedWeek = Number(week);
  const { dayDate, project, hours } = await request.json();

  if (Number.isNaN(parsedWeek)) {
    return NextResponse.json({ error: "Invalid week" }, { status: 400 });
  }

  return NextResponse.json(addWeeklyEntry(parsedWeek, dayDate, { project, hours }));
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ week: string }> }
) {
  const { week } = await params;
  const parsedWeek = Number(week);
  const { dayDate, taskId, project, hours } = await request.json();

  if (Number.isNaN(parsedWeek)) {
    return NextResponse.json({ error: "Invalid week" }, { status: 400 });
  }

  return NextResponse.json(updateWeeklyEntry(parsedWeek, taskId, dayDate, { project, hours }));
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ week: string }> }
) {
  const { week } = await params;
  const parsedWeek = Number(week);
  const { dayDate, taskId } = await request.json();

  if (Number.isNaN(parsedWeek)) {
    return NextResponse.json({ error: "Invalid week" }, { status: 400 });
  }

  return NextResponse.json(deleteWeeklyEntry(parsedWeek, taskId, dayDate));
}
