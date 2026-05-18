import Link from "next/link";
import { marketingNavLinks } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { ThemeToggle } from "@/components/ui/theme-toggle";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/85 backdrop-blur-md dark:bg-background/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight text-foreground">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 text-sm font-bold text-white shadow-sm">
            W
          </span>
          <span>{siteConfig.name}</span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
          {marketingNavLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-teal-600 dark:hover:text-teal-300"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <MobileMenu />
          <ThemeToggle />
          <Link
            href="/sign-in"
            className="hidden rounded-full border border-border bg-white/90 px-4 py-2 text-sm font-medium text-foreground transition hover:border-teal-500/50 hover:text-teal-700 dark:bg-card/80 dark:hover:border-teal-400/40 dark:hover:text-teal-200 sm:inline-flex"
          >
            Sign in
          </Link>
          <Link
            href="/sign-up"
            className="inline-flex rounded-full bg-gradient-to-r from-teal-600 to-cyan-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:brightness-110 focus-visible:outline-offset-2"
          >
            Get started
          </Link>
        </div>
      </div>
    </header>
  );
}
