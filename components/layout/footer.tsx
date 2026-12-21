import Link from "next/link";
import { ShieldHalf, Github, Twitter, Linkedin } from "lucide-react";
import { categories } from "@/data/categories";

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-surface/40">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent">
                <ShieldHalf className="h-5 w-5 text-background" />
              </div>
              <span className="font-display text-lg font-semibold text-white">
                OSINT<span className="text-primary">Hub</span>
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm text-slate-400">
              A curated directory of OSINT, penetration-testing, and threat-intelligence
              tools for researchers, red teams, and blue teams.
            </p>
            <div className="mt-4 flex gap-3">
              {[Github, Twitter, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-400 hover:border-primary/40 hover:text-primary transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Explore</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li><Link href="/tools" className="hover:text-primary">All Tools</Link></li>
              <li><Link href="/categories" className="hover:text-primary">Categories</Link></li>
              <li><Link href="/blog" className="hover:text-primary">Blog</Link></li>
              <li><Link href="/dashboard" className="hover:text-primary">Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Company</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li><Link href="/about" className="hover:text-primary">About</Link></li>
              <li><Link href="/contact" className="hover:text-primary">Contact</Link></li>
              <li><Link href="/admin" className="hover:text-primary">Admin</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Top Categories</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              {categories.slice(0, 4).map((c) => (
                <li key={c.slug}>
                  <Link href={`/categories/${c.slug}`} className="hover:text-primary">{c.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} OSINTHub. Built for educational and research purposes.</p>
          <p>All third-party tools remain the property of their respective owners.</p>
        </div>
      </div>
    </footer>
  );
}
