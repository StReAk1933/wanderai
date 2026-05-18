export function HowItWorks() {
  const steps = [
    {
      title: "Tell WanderAI your trip",
      body: "Dates, vibe, budget, must-sees — the more context, the smarter the plan.",
    },
    {
      title: "Review an adaptive itinerary",
      body: "Swap stops, tighten travel days, and keep everything in one place.",
    },
    {
      title: "Take it on the road",
      body: "Future mobile views and offline-friendly exports slot into this layout cleanly.",
    },
  ];

  return (
    <section id="how-it-works" className="border-t border-border bg-white py-20 dark:bg-background">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">How it works</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A simple loop designed for real travelers — with room to plug in auth, payments, and AI streaming later.
          </p>
        </div>

        <ol className="mt-14 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="relative rounded-2xl border border-border bg-zinc-50/90 p-6 shadow-sm dark:bg-card/90 dark:shadow-black/15"
            >
              <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-teal-600 to-cyan-600 text-sm font-bold text-white shadow-md shadow-teal-900/20">
                {index + 1}
              </span>
              <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
