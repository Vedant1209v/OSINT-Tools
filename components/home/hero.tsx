"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Shield, Terminal, Radar, Globe, Bug, Lock } from "lucide-react";
import { SearchBar } from "@/components/tools/search-bar";
import { Badge } from "@/components/ui/primitives";

const typedPhrases = ["OSINT tools.", "recon frameworks.", "malware sandboxes.", "threat intel feeds."];

const floatIcons = [
  { Icon: Terminal, className: "left-[8%] top-[18%]", delay: 0 },
  { Icon: Radar, className: "left-[85%] top-[22%]", delay: 0.6 },
  { Icon: Globe, className: "left-[12%] top-[70%]", delay: 1.1 },
  { Icon: Bug, className: "left-[88%] top-[68%]", delay: 1.6 },
  { Icon: Lock, className: "left-[50%] top-[10%]", delay: 2 },
];

export function Hero() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = typedPhrases[phraseIndex];
    const speed = deleting ? 40 : 70;
    const timeout = setTimeout(() => {
      if (!deleting) {
        if (typed.length < current.length) {
          setTyped(current.slice(0, typed.length + 1));
        } else {
          setTimeout(() => setDeleting(true), 1200);
        }
      } else {
        if (typed.length > 0) {
          setTyped(typed.slice(0, -1));
        } else {
          setDeleting(false);
          setPhraseIndex((i) => (i + 1) % typedPhrases.length);
        }
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [typed, deleting, phraseIndex]);

  function handleSearch(v: string) {
    setQuery(v);
  }

  function submitSearch(e: React.FormEvent) {
    e.preventDefault();
    router.push(`/tools${query ? `?q=${encodeURIComponent(query)}` : ""}`);
  }

  return (
    <div className="relative overflow-hidden pb-10 pt-20 sm:pt-28">
      {floatIcons.map(({ Icon, className, delay }, i) => (
        <motion.div
          key={i}
          className={`absolute hidden text-primary/20 sm:block ${className}`}
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 6, repeat: Infinity, delay, ease: "easeInOut" }}
        >
          <Icon className="h-10 w-10" />
        </motion.div>
      ))}

      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Badge className="mb-6">
            <Shield className="mr-1.5 h-3 w-3" /> 57 tools · 20 categories · always free to browse
          </Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-4xl font-bold leading-tight text-white sm:text-6xl"
        >
          The central hub for
          <br />
          <span className="text-gradient">{typed}</span>
          <span className="animate-pulse text-primary">|</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-5 max-w-2xl text-base text-slate-400 sm:text-lg"
        >
          Discover, compare, and launch the tools security researchers, red teams,
          and blue teams reach for every day — organized, searchable, and reviewed.
        </motion.p>

        <motion.form
          onSubmit={submitSearch}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative z-10 mx-auto mt-8 max-w-xl gradient-ring rounded-xl"
        >
          <SearchBar
            value={query}
            onChange={handleSearch}
            size="lg"
            placeholder="Search Shodan, crt.sh, Nmap, subdomain enum..."
          />
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500"
        >
          <span>Try:</span>
          {["Shodan", "Burp Suite", "MITRE ATT&CK", "crt.sh"].map((t) => (
            <button
              key={t}
              onClick={() => router.push(`/tools?q=${encodeURIComponent(t)}`)}
              className="rounded-full border border-white/10 px-3 py-1 hover:border-primary/40 hover:text-primary transition-colors"
            >
              {t}
            </button>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
