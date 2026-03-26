import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  const cookieStore = await cookies();
  const access = cookieStore.get("access_token")?.value;

  if (!access) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const res = await fetch("http://127.0.0.1:8000/api/auth/users/me/", {
    headers: {
      Authorization: `JWT ${access}`,
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    if (res.status === 401 || res.status === 403) {
      return NextResponse.json({ error: "Token expired or invalid" }, { status: 401 });
    }
    return NextResponse.json({ error: "Unable to fetch user" }, { status: res.status });
  }

  const data = await res.json();

  // Hide raw JWT tokens from client. Only return user attributes that are needed.
  if (Array.isArray(data)) {
    return NextResponse.json(
      data.map((user) => ({ id: user.id, email: user.email })),
      { status: 200 }
    );
  }

  if (data?.id && data?.email) {
    return NextResponse.json({ id: data.id, email: data.email }, { status: 200 });
  }

  return NextResponse.json({ error: "No user data" }, { status: 500 });
}
