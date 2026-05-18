/**
 * Core auth types. Swap the session source (NextAuth, Clerk, Auth.js, etc.)
 * without changing UI or feature modules.
 */
export type AuthProviderId = "email" | "oauth" | "anonymous";

export interface SessionUser {
  id: string;
  email?: string;
  name?: string;
  image?: string;
  provider?: AuthProviderId;
}

export interface AppSession {
  user: SessionUser;
  expiresAt?: string;
}
