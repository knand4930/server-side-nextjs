"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export interface User {
  id: string;
  email: string;
}

export async function getServerAuth(): Promise<User | null> {
  const cookieStore = await cookies();
  const access = cookieStore.get("access_token")?.value;

  if (!access) {
    return null;
  }

  try {
    const res = await fetch("http://127.0.0.1:8000/api/auth/users/me/", {
      headers: {
        Authorization: `JWT ${access}`,
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) {
      return null;
    }

    const data = await res.json();
    if (data?.id && data?.email) {
      return { id: data.id, email: data.email };
    }
    return null;
  } catch {
    return null;
  }
}

export async function getServerLeads() {
  const cookieStore = await cookies();
  const access = cookieStore.get("access_token")?.value;

  if (!access) {
    redirect("/login");
  }

  try {
    const res = await fetch("http://127.0.0.1:8000/api/leads/", {
      headers: {
        Authorization: `JWT ${access}`,
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) {
      return [];
    }

    return await res.json();
  } catch {
    return [];
  }
}

export async function refreshServerToken(): Promise<boolean> {
  const cookieStore = await cookies();
  const refresh = cookieStore.get("refresh_token")?.value;

  if (!refresh) {
    return false;
  }

  try {
    const res = await fetch("http://127.0.0.1:8000/api/auth/jwt/refresh/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh }),
    });

    const data = await res.json();
    if (!res.ok || !data?.access) {
      return false;
    }

    const secureFlag = process.env.NODE_ENV === "production";
    const store = await cookies();

    store.set("access_token", data.access, {
      httpOnly: true,
      secure: secureFlag,
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 30,
    });

    if (data.refresh) {
      store.set("refresh_token", data.refresh, {
        httpOnly: true,
        secure: secureFlag,
        sameSite: "strict",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
    }

    return true;
  } catch {
    return false;
  }
}
