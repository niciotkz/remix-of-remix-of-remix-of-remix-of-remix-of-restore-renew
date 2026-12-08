import { redirect } from "@tanstack/react-router";

import type { LmsStatus, Role } from "./types";

// For a route's beforeLoad: sends guests to sign in and back, and people without the role home.
export function requireUser(context: { lms: LmsStatus }, href: string, roles?: readonly Role[]) {
  const user = context.lms.user;
  if (!user) throw redirect({ to: "/login", search: { next: href } });
  if (roles && !roles.includes(user.role)) throw redirect({ to: "/dashboard" });
  return user;
}

// Where each role starts after signing in: students on their dashboard, faculty in the teaching
// workspace, admins in the admin overview.
export const homeFor = (role: Role) =>
  role === "student" ? "/dashboard" : role === "admin" ? "/admin" : "/teach";

// Only same-site paths are followed after signing in.
export const safeNext = (next: string | undefined, fallback = "/dashboard") =>
  next && next.startsWith("/") && !next.startsWith("//") ? next : fallback;
