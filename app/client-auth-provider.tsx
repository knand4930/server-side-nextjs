"use client";

import { AuthProvider } from "../lib/auth-context";
import { ReactNode } from "react";

interface User {
  id: string;
  email: string;
}

export default function ClientAuthProvider({
  children,
  initialUser,
}: {
  children: ReactNode;
  initialUser: User | null;
}) {
  return (
    <AuthProvider initialUser={initialUser}>
      {children}
    </AuthProvider>
  );
}
