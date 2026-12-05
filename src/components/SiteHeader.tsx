import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-3xl items-center justify-between px-6 pt-6">
      <Link
        href="/"
        className="font-serif text-xl font-semibold tracking-tight"
      >
        DevJournal
      </Link>
      <nav aria-label="Main" className="flex items-center gap-5 text-sm">
        <Link
          href="/articles"
          className="text-muted hover:text-foreground hover:underline"
        >
          Articles
        </Link>
        <ThemeToggle />
      </nav>
    </header>
  );
}