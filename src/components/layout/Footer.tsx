import { siteConfig } from "@/config/site";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
            reserved.
          </p>
          <nav
            className="flex gap-4 text-sm text-slate-500"
            aria-label="Footer navigation"
          >
            <Link
              href="/about"
              className="transition-colors hover:text-slate-900"
            >
              About
            </Link>
            <Link
              href="/blog"
              className="transition-colors hover:text-slate-900"
            >
              Blog
            </Link>
            <Link
              href="/contact"
              className="transition-colors hover:text-slate-900"
            >
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
