
import Link from "next/link";

import {
  ShieldHalf,
  ShieldCheck,
  Github,
  Mail,
  Smartphone,
  Download,
  ExternalLink,
} from "lucide-react";

import { categories } from "@/data/categories";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const linkClass =
    "transition-colors duration-200 hover:text-primary";

  const socialClass =
    "flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition-all duration-200 hover:border-primary/40 hover:bg-primary/10 hover:text-primary";

  return (
    <footer className="relative border-t border-white/10 bg-surface/40">

      {/* Decorative gradient */}

      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">

        {/* Main Footer */}

        <div className="grid grid-cols-2 gap-10 md:grid-cols-5">

          {/* Brand Section */}

          <div className="col-span-2">

            <Link
              href="/"
              className="inline-flex items-center gap-3"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent">
                <ShieldHalf className="h-6 w-6 text-background" />
              </div>

              <span className="font-display text-xl font-bold text-white">
                Cyber
                <span className="text-primary">
                  IntelX
                </span>
              </span>
            </Link>

            {/* Tagline */}

            <p className="mt-4 text-xs font-medium tracking-wide text-primary">
              Discover. Analyze. Investigate. Defend.
            </p>

            {/* Description */}

            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              A centralized cybersecurity resource
              platform for OSINT, threat intelligence,
              reconnaissance and digital investigations.
              Built for security researchers, professionals
              and students.
            </p>

            {/* Social Links */}

            <div className="mt-5 flex flex-wrap gap-3">

              <a
                href="https://github.com/Vedant1209v"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                title="GitHub Profile"
                className={socialClass}
              >
                <Github className="h-5 w-5" />
              </a>

              <a
                href="mailto:landgevedant24@gmail.com"
                aria-label="Email Developer"
                title="Email Developer"
                className={socialClass}
              >
                <Mail className="h-5 w-5" />
              </a>

              <a
                href="/downloads/CyberIntelX.apk"
                download="CyberIntelX.apk"
                aria-label="Download Android App"
                title="Download Android App"
                className={socialClass}
              >
                <Smartphone className="h-5 w-5" />
              </a>

            </div>

          </div>

          {/* Explore */}

          <div>

            <h4 className="text-sm font-semibold text-white">
              Explore
            </h4>

            <ul className="mt-4 space-y-3 text-sm text-slate-400">

              <li>
                <Link href="/tools" className={linkClass}>
                  All Tools
                </Link>
              </li>

              <li>
                <Link href="/categories" className={linkClass}>
                  Categories
                </Link>
              </li>

              <li>
                <Link href="/dashboard" className={linkClass}>
                  Dashboard
                </Link>
              </li>

              <li>
                <Link href="/blog" className={linkClass}>
                  Blog
                </Link>
              </li>

            </ul>

          </div>

          {/* Security Resources */}

          <div>

            <h4 className="text-sm font-semibold text-white">
              Security Resources
            </h4>

            <ul className="mt-4 space-y-3 text-sm text-slate-400">

              {categories.slice(0, 4).map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/categories/${category.slug}`}
                    className={linkClass}
                  >
                    {category.name}
                  </Link>
                </li>
              ))}

            </ul>

          </div>

          {/* Project Links */}

          <div>

            <h4 className="text-sm font-semibold text-white">
              Project
            </h4>

            <ul className="mt-4 space-y-3 text-sm text-slate-400">

              <li>
                <Link href="/about" className={linkClass}>
                  About CyberIntelX
                </Link>
              </li>

              <li>
                <Link href="/contact" className={linkClass}>
                  Contact Developer
                </Link>
              </li>

              <li>
                <a
                  href="https://github.com/Vedant1209v/OSINT-Tools"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-primary"
                >
                  GitHub Repository
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>

              <li>
                <a
                  href="/downloads/CyberIntelX.apk"
                  download="CyberIntelX.apk"
                  className="inline-flex items-center gap-2 font-medium text-secondary transition-colors hover:text-primary"
                >
                  <Download className="h-4 w-4" />
                  Android App
                </a>
              </li>

            </ul>

          </div>

        </div>

        {/* Developer Credits */}

        <div className="mt-12 border-t border-white/10 py-8 text-center">

          <p className="text-xs uppercase tracking-widest text-slate-500">
            Designed &amp; Developed by
          </p>

          <Link
            href="/about"
            className="mt-3 inline-block font-display text-xl font-semibold text-primary transition-colors hover:text-white"
          >
            Vedant Santosh Landge
          </Link>

          <p className="mt-2 text-sm text-slate-400">
            B.Sc. Computer Applications | Capstone Project
          </p>

          <p className="mt-1 text-xs text-slate-500">
            Mulund College of Commerce (Autonomous)
          </p>

        </div>

        {/* Copyright and Disclaimer */}

        <div className="border-t border-white/10 pt-6">

          <div className="flex flex-col items-center justify-between gap-4 text-center text-xs text-slate-500 sm:flex-row sm:text-left">

            <p>
              &copy; {currentYear} CyberIntelX.
              All rights reserved.
            </p>

            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-secondary" />

              <span>
                Built for ethical cybersecurity and
                authorized research.
              </span>
            </div>

          </div>

          <p className="mt-4 text-center text-xs leading-relaxed text-slate-500">
            CyberIntelX is an academic cybersecurity
            project intended for educational and authorized
            security research purposes only.
            All third-party tools, trademarks and services
            remain the property of their respective owners.
          </p>

        </div>

      </div>

    </footer>
  );
}
