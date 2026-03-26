// app/api/auth/login/route.ts
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  if (!body?.email || !body?.password) {
    return NextResponse.json({ error: "Missing email or password" }, { status: 400 });
  }

  const res = await fetch("http://127.0.0.1:8000/api/auth/jwt/create/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: body.email, password: body.password }),
  });

  const data = await res.json();

  if (!res.ok || !data?.access || !data?.refresh) {
    const message = data?.detail || "Invalid credentials";
    return NextResponse.json({ error: message }, { status: res.status || 400 });
  }

  const secureFlag = process.env.NODE_ENV === "production";
  const cookieOptions = {
    httpOnly: true,
    secure: secureFlag,
    sameSite: "strict" as const,
    path: "/",
  };

  const cookieStore = await cookies();

  cookieStore.set("access_token", data.access, {
    ...cookieOptions,
    maxAge: 60 * 30, // 30 minutes
  });
  cookieStore.set("refresh_token", data.refresh, {
    ...cookieOptions,
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });

  return NextResponse.json({ success: true });
}