import Link from "next/link";

export function PricingTeaser() {
  return (
    <section id="pricing" className="border-t border-border bg-zinc-50 py-20 dark:bg-zinc-950/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Pricing</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Start free while we finish the beta. Stripe or Paddle can drop into this route group when you are ready.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-lg rounded-3xl border border-border bg-white p-8 shadow-lg dark:bg-card dark:shadow-xl dark:shadow-black/25">
          <div className="flex items-baseline justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-300">Explorer</p>
              <p className="mt-2 text-4xl font-bold text-foreground">$0</p>
              <p className="text-sm text-muted-foreground">per month during beta</p>
            </div>
            <span className="rounded-full bg-teal-500/15 px-3 py-1 text-xs font-semibold text-teal-800 dark:bg-teal-400/15 dark:text-teal-200">
              Beta
            </span>
          </div>
          <ul className="mt-8 space-y-3 text-sm text-muted-foreground">
            <li className="flex gap-2">
              <span className="mt-0.5 text-teal-600 dark:text-teal-400">✓</span>
              Core itinerary generation (when AI keys are configured)
            </li>
            <li className="flex gap-2">
              <span className="mt-0.5 text-teal-600 dark:text-teal-400">✓</span>
              Saved trips synced to your account (after auth lands)
            </li>
            <li className="flex gap-2">
              <span className="mt-0.5 text-teal-600 dark:text-teal-400">✓</span>
              Email updates for major releases
            </li>
          </ul>
          <Link
            href="/sign-up"
            className="mt-8 flex w-full items-center justify-center rounded-full bg-gradient-to-r from-teal-600 to-cyan-600 py-3 text-sm font-semibold text-white transition hover:brightness-110 focus-visible:outline-offset-4"
          >
            Join the waitlist
          </Link>
        </div>
      </div>
    </section>
  );
}
