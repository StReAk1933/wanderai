export const siteConfig = {
  name: "WanderAI",
  tagline: "Travel planning, guided by AI",
  description:
    "WanderAI helps you discover places, build itineraries, and travel smarter with an AI copilot built for explorers.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  links: {
    github: "https://github.com",
    twitter: "https://twitter.com",
  },
} as const;
