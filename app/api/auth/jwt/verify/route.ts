import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
  const cookieStore = await cookies();
  const access = cookieStore.get("access_token")?.value;

  if (!access) {
    return NextResponse.json({ valid: false, error: "No access token" }, { status: 401 });
  }

  const res = await fetch("http://127.0.0.1:8000/api/auth/jwt/verify/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token: access }),
  });

  if (!res.ok) {
    return NextResponse.json({ valid: false }, { status: res.status });
  }

  return NextResponse.json({ valid: true });
}
