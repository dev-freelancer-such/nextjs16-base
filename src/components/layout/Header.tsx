import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        <Link href="/" className="text-xl font-bold tracking-tight">
          {siteConfig.shortName}
        </Link>
        <ul className="flex items-center gap-6 text-sm font-medium text-slate-600">
          <li>
            <Link
              href="/about"
              className="transition-colors hover:text-slate-900"
            >
              About
            </Link>
          </li>
          <li>
            <Link
              href="/blog"
              className="transition-colors hover:text-slate-900"
            >
              Blog
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              className="transition-colors hover:text-slate-900"
            >
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
