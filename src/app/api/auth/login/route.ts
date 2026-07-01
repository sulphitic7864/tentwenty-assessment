import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(request: Request) {
  const { email, password } = await request.json();

  const isValidDemoLogin =
    email === "demo@example.com" && password === "password123";

  if (!isValidDemoLogin) {
    return NextResponse.json(
      { error: "Invalid credentials" },
      { status: 401 }
    );
  }

  const sessionValue = JSON.stringify({
    name: "John Doe",
    email,
    role: "employee",
  });

  (await cookies()).set({
    name: "ticktock_session",
    value: sessionValue,
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return NextResponse.json({ success: true });
}
