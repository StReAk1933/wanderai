"use client";

import * as React from "react";
import jsPDF from "jspdf";

const travelStyles = [
  { value: "", label: "Select your travel style" },
  { value: "luxury", label: "Luxury & boutique stays" },
  { value: "adventure", label: "Adventure & outdoors" },
  { value: "food", label: "Food, wine & local markets" },
  { value: "culture", label: "Culture, museums & history" },
  { value: "slow", label: "Slow travel · remote-work friendly" },
  { value: "family", label: "Family-friendly pace" },
] as const;

const inputClass =
  "w-full rounded-xl border border-border/80 bg-white/55 px-4 py-3.5 text-sm text-foreground shadow-sm backdrop-blur-sm transition duration-200 placeholder:text-muted-foreground/80 hover:border-teal-500/25 hover:bg-white/70 focus:border-teal-500/40 focus:outline-none focus:ring-2 focus:ring-ring/35 dark:border-white/10 dark:bg-white/[0.06] dark:hover:border-teal-400/25 dark:hover:bg-white/[0.09] dark:focus:border-teal-400/35";

const labelClass = "mb-2 block text-xs font-semibold uppercase tracking-wider text-muted-foreground";

export function AiTripPlanner() {
  const [submitted, setSubmitted] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");
  const [itinerary, setItinerary] = React.useState<string[]>([]);
  const [summary, setSummary] = React.useState("");
  const [copied, setCopied] = React.useState(false);
  const [imageUrl, setImageUrl] = React.useState("");
  const [travelStyle, setTravelStyle] = React.useState("");
  const [destination, setDestination] = React.useState("");
  const [budget, setBudget] = React.useState("");
  const [days, setDays] = React.useState(7);
  const [travelers, setTravelers] = React.useState(1);
  const dismissRef = React.useRef<number | undefined>(undefined);

  React.useEffect(() => {
    return () => {
      if (dismissRef.current !== undefined) window.clearTimeout(dismissRef.current);
    };
  }, []);

  React.useEffect(() => {
    const savedTrip = localStorage.getItem("latestTrip");
  
    if (savedTrip) {
      const parsed = JSON.parse(savedTrip);
  
      setSummary(parsed.summary || "");
      setItinerary(parsed.itinerary || []);
    }
  }, []);

  async function typeItinerary(items: string[]) {
    setItinerary([]);
  
    for (let i = 0; i < items.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 500));
  
      setItinerary((prev) => [...prev, items[i]]);
    }
  }

  async function fetchDestinationImage(query: string) {
    try {
      const response = await fetch(
        `https://api.unsplash.com/search/photos?query=${query}&per_page=1&client_id=${process.env.NEXT_PUBLIC_UNSPLASH_ACCESS_KEY}`
      );
  
      const data = await response.json();
  
      if (!data.results || data.results.length === 0) {
        return "";
      }
      
      return data.results[0].urls.regular;
    } catch (error) {
      console.error(error);
      return "";
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const image = await fetchDestinationImage(destination);

setImageUrl(image);
    setTimeout(async () => {

      setSubmitted(true);
      try {
        const response = await fetch("/api/generate", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            destination,
            days,
            travelers,
            budget,
            travelStyle,
          }),
        });
      
        const data = await response.json();
        setSummary(data.summary);
        await typeItinerary(data.itinerary);
        localStorage.setItem(
          "latestTrip",
          JSON.stringify({
            summary: data.summary,
            itinerary: data.itinerary,
          })
        );
      } catch (err) {
        setError("Something went wrong. Please try again.");
      } finally {
        setLoading(false);
      }
    
      dismissRef.current = window.setTimeout(() => {
        setSubmitted(false);
        dismissRef.current = undefined;
      }, 5000);
    
    }, 2000);
  }

  function copyItinerary() {
    const text = itinerary.join("\n\n");
  
    navigator.clipboard.writeText(text);
  
    setCopied(true);
  
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  }

  function downloadPDF() {
    const doc = new jsPDF();
  
    doc.setFontSize(18);
    doc.text("WanderAI Trip Plan", 20, 20);
  
    doc.setFontSize(12);
  
    let y = 40;
  
    itinerary.forEach((day) => {
      doc.text(day, 20, y);
      y += 20;
    });
  
    doc.save("wanderai-itinerary.pdf");
  }

  return (
    <section
      id="trip-planner"
      className="relative overflow-hidden border-t border-border/60 bg-gradient-to-b from-transparent via-teal-500/[0.03] to-transparent py-14 sm:py-20 dark:via-teal-950/20"
      aria-labelledby="trip-planner-heading"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-teal-400/15 blur-3xl dark:bg-teal-500/10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 top-0 h-64 w-64 rounded-full bg-cyan-400/12 blur-3xl dark:bg-cyan-500/8"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center rounded-full border border-teal-500/20 bg-teal-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-teal-800 dark:border-teal-400/25 dark:bg-teal-400/10 dark:text-teal-200">
            AI trip planner
          </p>
          <h2
            id="trip-planner-heading"
            className="mt-5 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
          >
            Sketch a trip in seconds. Refine it like a pro.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Drop in where you are going, what you can spend, and how you like to travel. WanderAI will assemble a
            day-by-day draft you can tweak before you ever open a spreadsheet.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="animate-fade-in-up mx-auto mt-10 max-w-2xl rounded-[1.75rem] border border-white/60 bg-white/45 p-6 shadow-[0_8px_40px_-12px_rgba(15,23,42,0.12)] backdrop-blur-2xl transition duration-300 hover:border-teal-500/20 hover:shadow-[0_12px_48px_-12px_rgba(20,184,166,0.18)] sm:p-9 dark:border-white/[0.08] dark:bg-[rgba(15,23,42,0.45)] dark:shadow-[0_8px_40px_-12px_rgba(0,0,0,0.45)] dark:hover:border-teal-400/15 dark:hover:shadow-[0_16px_56px_-16px_rgba(20,184,166,0.12)]"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="destination" className={labelClass}>
                Destination
              </label>
              <input
                id="destination"
                name="destination"
                type="text"
                required
                autoComplete="off"
                placeholder="e.g. Kyoto & Osaka · 10 days · April shoulder season"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="budget" className={labelClass}>
                Budget
              </label>
              <input
                id="budget"
                name="budget"
                type="text"
                required
                placeholder="$3,200 total · lodging + trains + meals"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="days" className={labelClass}>
                Number of days
              </label>
              <input
                id="days"
                name="days"
                type="number"
                min={1}
                max={90}
                required
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className={inputClass}
              />
              <p className="mt-1.5 text-xs text-muted-foreground">Most travelers start with 5–14 days.</p>
            </div>

            <div>
  <label htmlFor="travelers" className={labelClass}>
    Number of travelers
  </label>

  <input
    id="travelers"
    name="travelers"
    type="number"
    min={1}
    max={20}
    required
    value={travelers}
    onChange={(e) => setTravelers(Number(e.target.value))}
    className={inputClass}
  />

  <p className="mt-1.5 text-xs text-muted-foreground">
    Helps AI personalize stays, transport, and activities.
  </p>
</div>

            <div className="sm:col-span-2">
              <label htmlFor="travel-style" className={labelClass}>
                Travel style
              </label>
              <div className="group relative">
              <select
  id="travel-style"
  name="travelStyle"
  required
  value={travelStyle}
  onChange={(e) => setTravelStyle(e.target.value)}
  className={`${inputClass} appearance-none pr-10`}
>
                  {travelStyles.map((opt) => (
                    <option key={opt.value || "placeholder"} value={opt.value} disabled={opt.value === ""}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground transition group-hover:text-foreground">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </span>
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground">
                We weight neighborhoods, transit, and pacing to match this profile.
              </p>
            </div>
          </div>

          <div className="mt-8">
            <button
              type="submit"
              disabled={loading}
              className={`group relative w-full overflow-hidden rounded-2xl bg-gradient-to-r from-teal-600 via-teal-500 to-cyan-600 px-6 py-4 text-base font-semibold text-white shadow-lg shadow-teal-600/25 transition duration-300 motion-safe:hover:scale-[1.01] hover:shadow-xl hover:shadow-teal-500/30 motion-safe:active:scale-[0.99] dark:shadow-teal-900/40 dark:hover:shadow-teal-500/20
                ${loading ? "cursor-not-allowed opacity-50" : ""}
                `}            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                <svg
                  className="h-5 w-5 opacity-90 transition duration-300 group-hover:-translate-y-0.5 group-hover:rotate-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
                {loading ? "Generating..." : "Generate my Journey"}
              </span>
              <span
                aria-hidden
                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition duration-700 ease-out group-hover:translate-x-full"
              />
            </button>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Beta preview · itineraries are generated on demand and stay private to your workspace once auth ships.
            </p>
          </div>

          {submitted ? (
            <p
              role="status"
              className="mt-5 rounded-xl border border-teal-500/25 bg-teal-500/10 px-4 py-3 text-center text-sm font-medium text-teal-900 dark:text-teal-100"
            >
              AI Planner Coming Soon.
            </p>
          ) : null}
          {itinerary && (
  <div className="mt-6 rounded-2xl border border-teal-500/20 bg-teal-500/5 p-5 backdrop-blur-sm">
    <div className="mb-3 flex items-center gap-2">
      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-500 text-sm font-bold text-white">
        AI
      </div>

      <div>
        <p className="text-sm font-semibold">WanderAI Assistant</p>
        <p className="text-xs text-muted-foreground">
          Personalized itinerary generated
        </p>
      </div>
    </div>

    {loading && itinerary.length === 0 && (
  <div className="mt-6 space-y-4">
    {[1, 2, 3].map((item) => (
      <div
        key={item}
        className="animate-pulse rounded-2xl border border-teal-500/10 bg-background/40 p-5"
      >
        <div className="mb-3 h-5 w-40 rounded bg-teal-500/20" />

        <div className="space-y-2">
          <div className="h-4 rounded bg-muted/40" />
          <div className="h-4 w-5/6 rounded bg-muted/40" />
          <div className="h-4 w-4/6 rounded bg-muted/40" />
        </div>
      </div>
    ))}
  </div>
)}

{imageUrl && (
  <div className="mb-6 overflow-hidden rounded-3xl border border-border/40 shadow-xl">
    <img
      src={imageUrl}
      alt={destination}
      className="h-72 w-full object-cover"
    />
  </div>
)}

{summary && (
  <div className="mb-6 rounded-2xl border border-teal-500/20 bg-teal-500/5 p-5">
    <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-teal-500">
      AI Trip Summary
    </p>

    <p className="text-base leading-7 text-foreground/90">
      {summary}
    </p>
  </div>
)}

{copied && (
  <div className="mb-4 rounded-xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm font-medium text-green-400 shadow-sm">
    Itinerary copied successfully ✨
  </div>
)}

{itinerary.length > 0 && (
  <button
    type="button"
    onClick={downloadPDF}
    className="mb-6 ml-3 rounded-xl border border-purple-500/20 bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-400 transition hover:bg-purple-500/20"
  >
    Download PDF
  </button>
)}

{itinerary.length > 0 && (
  <button
    type="button"
    onClick={copyItinerary}
    className="mb-4 rounded-xl border border-teal-500/20 bg-teal-500/10 px-4 py-2 text-sm font-medium text-teal-500 transition hover:bg-teal-500/20"
  >
    Copy Itinerary
  </button>
)}

    <div className="text-sm leading-relaxed text-foreground">
    {itinerary.map((day, index) => {
  const [title, description] = day.split("|");

  return (
  <div
    key={index}
    className="mb-2 rounded-xl border border-teal-500 bg-teal-500/10 p-4"
  >
    <div>
  <p className="mb-3 text-xl font-bold text-teal-500">
    {title}
  </p>

  <p className="text-base leading-8 text-foreground/90">
    {description}
  </p>
</div>
  </div>
  );
})}
    </div>
  </div>
)}

{error && (
  <p className="mt-4 text-sm text-red-500">
    {error}
  </p>
)}
        </form>
      </div>
    </section>
  );
}
