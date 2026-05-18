import Link from "next/link";
import { marketingNavLinks } from "@/config/navigation";
import { siteConfig } from "@/config/site";

const footerColumns = [
  {
    title: "Product",
    links: [...marketingNavLinks],
  },
  {
    title: "Company",
    links: [
      { href: "#about", label: "About" },
      { href: "#careers", label: "Careers" },
      { href: "#contact", label: "Contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "#privacy", label: "Privacy" },
      { href: "#terms", label: "Terms" },
    ],
  },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-zinc-50/90 dark:bg-zinc-950/50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-semibold tracking-tight text-foreground">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 text-sm font-bold text-white shadow-sm">
                W
              </span>
              <span>{siteConfig.name}</span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">{siteConfig.description}</p>
          </div>

          {footerColumns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-foreground">{col.title}</h3>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="transition hover:text-teal-600 dark:hover:text-teal-300">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href={siteConfig.links.twitter}
              className="transition hover:text-teal-600 dark:hover:text-teal-300"
              target="_blank"
              rel="noreferrer"
            >
              Twitter
            </a>
            <a
              href={siteConfig.links.github}
              className="transition hover:text-teal-600 dark:hover:text-teal-300"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
