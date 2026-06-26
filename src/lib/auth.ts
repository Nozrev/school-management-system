"use client";

import { mockUsers } from "./mock-data";
import type { User, UserRole } from "./types";

const STORAGE_KEY = "sms.currentUser";

export function getDashboardPath(role: UserRole) {
  const paths: Record<UserRole, string> = {
    Student: "/dashboard/student",
    Teacher: "/dashboard/teacher",
    Admin: "/dashboard/admin",
    SuperAdmin: "/dashboard/superadmin"
  };

  return paths[role];
}

export function signInWithMockUser(email: string): User | null {
  const user = mockUsers.find((candidate) => candidate.email.toLowerCase() === email.toLowerCase());

  if (!user) {
    return null;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  return user;
}

export function getCurrentUser(): User | null {
  if (typeof window === "undefined") {
    return null;
  }

  const rawUser = window.localStorage.getItem(STORAGE_KEY);
  return rawUser ? (JSON.parse(rawUser) as User) : null;
}

export function signOut() {
  window.localStorage.removeItem(STORAGE_KEY);
}
