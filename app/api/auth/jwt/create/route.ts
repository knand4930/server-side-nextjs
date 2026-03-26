import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import type { ResponseCookie } from "next/dist/compiled/@edge-runtime/cookies";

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
  const cookieOptions: Partial<ResponseCookie> = {
    httpOnly: true,
    secure: secureFlag,
    sameSite: "strict",
    path: "/",
  };

  const cookieStore = await cookies();

  cookieStore.set("access_token", data.access, {
    ...cookieOptions,
    maxAge: 60 * 30,
  });

  cookieStore.set("refresh_token", data.refresh, {
    ...cookieOptions,
    maxAge: 60 * 60 * 24 * 7,
  });

  return NextResponse.json({ success: true });
}
