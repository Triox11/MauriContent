import { cookies } from "next/headers";
import { readDb } from "./db";
import type { Role, User } from "./types";

// Minimal session: a signed-ish cookie holding the user id.
// For the MVP we store the raw user id in an httpOnly cookie. Good enough to
// demo role-gated flows; HOOK: replace with a real session/JWT before launch.

const SESSION_COOKIE = "mc_session";

export function setSession(userId: string) {
  cookies().set(SESSION_COOKIE, userId, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // 30 days
  });
}

export function clearSession() {
  cookies().delete(SESSION_COOKIE);
}

export async function getCurrentUser(): Promise<User | null> {
  const id = cookies().get(SESSION_COOKIE)?.value;
  if (!id) return null;
  const db = await readDb();
  return db.users.find((u) => u.id === id) ?? null;
}

// Throws-free role guard helper for server components/actions.
export async function requireRole(role: Role): Promise<User | null> {
  const user = await getCurrentUser();
  if (!user || user.role !== role) return null;
  return user;
}
