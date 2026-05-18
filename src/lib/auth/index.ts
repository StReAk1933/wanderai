import type { AppSession } from "./types";

/**
 * Placeholder session resolver for the App Router.
 * Replace this with your auth library's `auth()` / `getServerSession` / `currentUser()`.
 */
export async function getServerSession(): Promise<AppSession | null> {
  return null;
}

export function assertAuthenticated(session: AppSession | null): asserts session is AppSession {
  if (!session) {
    throw new Error("Unauthorized");
  }
}

export type { AppSession, SessionUser } from "./types";
