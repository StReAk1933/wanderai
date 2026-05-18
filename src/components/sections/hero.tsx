import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal-200/50 via-white to-white dark:from-teal-900/25 dark:via-background dark:to-background"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-teal-500/40 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24 lg:px-8 lg:pt-28">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center rounded-full border border-teal-500/20 bg-teal-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-teal-800 dark:border-teal-400/20 dark:bg-teal-400/10 dark:text-teal-200">
            Early access
          </p>
          <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {siteConfig.tagline}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {siteConfig.description}
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <Link
              href="/sign-up"
              className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-teal-600 to-cyan-600 px-8 py-3 text-base font-semibold text-white shadow-lg shadow-teal-500/25 transition hover:brightness-110 focus-visible:outline-offset-4 sm:w-auto"
            >
              Start planning free
            </Link>
            <Link
              href="#how-it-works"
              className="inline-flex w-full items-center justify-center rounded-full border border-border bg-white/90 px-8 py-3 text-base font-semibold text-foreground shadow-sm backdrop-blur-sm transition hover:border-teal-500/40 hover:text-teal-700 dark:bg-card/90 dark:hover:border-teal-400/50 dark:hover:text-teal-200 sm:w-auto"
            >
              See how it works
            </Link>
          </div>

          <dl className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3" id="features">
            {[
              { k: "Itineraries", v: "Built in minutes, tuned to your pace and budget." },
              { k: "Local gems", v: "Surface places you would miss with generic search." },
              { k: "Live updates", v: "Architecture ready for real-time AI responses." },
            ].map((item) => (
              <div
                key={item.k}
                className="rounded-2xl border border-border bg-white/80 p-5 text-left shadow-sm backdrop-blur dark:bg-card/95 dark:shadow-black/20"
              >
                <dt className="text-sm font-semibold text-foreground">{item.k}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
