import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sign in",
};

export default function SignInPage() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-lg flex-col justify-center px-4 py-16 sm:px-6">
      <div className="rounded-3xl border border-border bg-white p-8 shadow-sm dark:bg-card">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Sign in</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Authentication is not wired yet. When you add Auth.js, Clerk, or NextAuth, mount the provider in{" "}
          <code className="rounded border border-border bg-zinc-100 px-1.5 py-0.5 font-mono text-xs text-zinc-800 dark:bg-zinc-800/80 dark:text-zinc-100">
            src/app/layout.tsx
          </code>{" "}
          and replace this route with your sign-in UI.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          Session types live in{" "}
          <code className="rounded border border-border bg-zinc-100 px-1.5 py-0.5 font-mono text-xs text-zinc-800 dark:bg-zinc-800/80 dark:text-zinc-100">
            src/lib/auth
          </code>
          .
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex text-sm font-semibold text-teal-700 hover:text-teal-800 dark:text-teal-300 dark:hover:text-teal-200"
        >
          ← Back home
        </Link>
      </div>
    </div>
  );
}
