import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
  const cookieStore = await cookies();
  const refresh = cookieStore.get("refresh_token")?.value;

  if (!refresh) {
    return NextResponse.json({ error: "No refresh token" }, { status: 401 });
  }

  const res = await fetch("http://127.0.0.1:8000/api/auth/jwt/refresh/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh }),
  });

  const data = await res.json();
  if (!res.ok || !data?.access) {
    return NextResponse.json({ error: data?.detail || "Unable to refresh token" }, { status: res.status || 401 });
  }

  const secureFlag = process.env.NODE_ENV === "production";
  const cookieOptions = {
    httpOnly: true,
    secure: secureFlag,
    sameSite: "strict" as const,
    path: "/",
  };

  cookieStore.set("access_token", data.access, {
    ...cookieOptions,
    maxAge: 60 * 30,
  });

  if (data.refresh) {
    cookieStore.set("refresh_token", data.refresh, {
      ...cookieOptions,
      maxAge: 60 * 60 * 24 * 7,
    });
  }

  return NextResponse.json({ success: true });
}
