import { TrendingUp, ArrowUpRight } from "lucide-react";
import { Section, Eyebrow } from "@/components/ui/primitives";

const newsItems = [
  { tag: "Advisory", title: "Widely-used SSH library patches authentication bypass", time: "3h ago" },
  { tag: "Research", title: "New phishing kit spotted abusing QR-code redirect chains", time: "8h ago" },
  { tag: "Advisory", title: "Critical deserialization flaw disclosed in popular CMS plugin", time: "1d ago" },
  { tag: "Industry", title: "Major cloud provider rolls out default-on bot-mitigation for all tiers", time: "1d ago" },
  { tag: "Research", title: "Ransomware group shifts to double-extortion via cloud storage exfil", time: "2d ago" },
];

export function NewsSection() {
  return (
    <Section className="border-t border-white/5">
      <div className="mb-8 flex items-center gap-3">
        <TrendingUp className="h-5 w-5 text-secondary" />
        <div>
          <Eyebrow>Live feed · UI preview</Eyebrow>
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">Latest in Cybersecurity</h2>
        </div>
      </div>
      <div className="glass divide-y divide-white/5 rounded-2xl">
        {newsItems.map((item, i) => (
          <a
            key={i}
            href="#"
            className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-white/[0.03]"
          >
            <div className="flex items-center gap-4">
              <span className="shrink-0 rounded-full border border-white/10 px-2.5 py-0.5 text-xs text-slate-400">
                {item.tag}
              </span>
              <p className="text-sm text-slate-200">{item.title}</p>
            </div>
            <div className="flex shrink-0 items-center gap-2 text-xs text-slate-500">
              {item.time}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}
