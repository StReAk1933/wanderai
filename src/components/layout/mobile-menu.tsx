"use client";

import Link from "next/link";
import * as React from "react";
import { marketingNavLinks } from "@/config/navigation";

export function MobileMenu() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="relative md:hidden">
      <button
        type="button"
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white/90 text-foreground shadow-sm transition hover:border-teal-500/40 dark:bg-card/90"
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="sr-only">Open menu</span>
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
          {open ? (
            <path d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      {open ? (
        <>
          <button
            type="button"
            className="fixed inset-0 z-40 bg-black/20 backdrop-blur-[1px] dark:bg-black/40"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          />
          <nav
            id="mobile-nav"
            className="absolute right-0 z-50 mt-2 w-56 rounded-2xl border border-border bg-white p-2 text-sm shadow-xl dark:bg-card"
          >
            <div className="flex flex-col gap-1 py-1">
              {marketingNavLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-xl px-3 py-2 font-medium text-foreground transition hover:bg-teal-500/10 hover:text-teal-800 dark:hover:bg-teal-400/15 dark:hover:text-teal-200"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/sign-in"
                className="rounded-xl px-3 py-2 font-medium text-foreground transition hover:bg-teal-500/10 hover:text-teal-800 dark:hover:bg-teal-400/15 dark:hover:text-teal-200"
                onClick={() => setOpen(false)}
              >
                Sign in
              </Link>
            </div>
          </nav>
        </>
      ) : null}
    </div>
  );
}
