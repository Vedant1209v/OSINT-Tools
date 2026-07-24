import type { Metadata } from "next";
import { Target, Eye, Zap, ShieldCheck, Users, Search } from "lucide-react";
import { team, timeline } from "@/data/site";
import { Section, Eyebrow } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about OSINTHub's mission to make cybersecurity tooling easier to discover, compare, and use responsibly.",
};

const features = [
  { icon: Search, title: "Live search & filters", description: "Find the right tool by name, category, pricing, or difficulty in seconds." },
  { icon: ShieldCheck, title: "Vetted listings", description: "Every tool is reviewed for legitimacy and active maintenance before being added." },
  { icon: Zap, title: "Fast, focused pages", description: "No bloated dashboards — just the details you need before clicking through." },
  { icon: Users, title: "Community-informed", description: "Suggestions and feedback from researchers shape what gets added and how it's described." },
];

export default function AboutPage() {
  return (
    <div>
      <Section className="pb-8 text-center">
        <Eyebrow>About OSINTHub</Eyebrow>
        <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
          One hub for the tools security work runs on
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-slate-400">
          We started this as an internal list of go-to links. It grew into a directory because
          the same question kept coming up: "what's the best tool for this?"
        </p>
      </Section>

      <Section className="border-t border-white/5">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="glass rounded-2xl p-8">
            <Target className="h-8 w-8 text-primary" />
            <h2 className="mt-4 font-display text-xl font-semibold text-white">Mission</h2>
            <p className="mt-2 text-slate-400">
              Make it fast to find, compare, and understand the tradeoffs of security tools —
              so researchers spend less time searching and more time working.
            </p>
          </div>
          <div className="glass rounded-2xl p-8">
            <Eye className="h-8 w-8 text-secondary" />
            <h2 className="mt-4 font-display text-xl font-semibold text-white">Vision</h2>
            <p className="mt-2 text-slate-400">
              A single, trustworthy reference point for the security community — one that stays
              current as tools evolve and new ones emerge.
            </p>
          </div>
        </div>
      </Section>

      <Section className="border-t border-white/5">
        <div className="mb-10 text-center">
          <Eyebrow>Why teams use this</Eyebrow>
          <h2 className="font-display text-3xl font-bold text-white">Features</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="glass neon-border rounded-2xl p-6">
              <f.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-3 font-display text-base font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-400">{f.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="border-t border-white/5">
        <div className="mb-10 text-center">
          <Eyebrow>How we got here</Eyebrow>
          <h2 className="font-display text-3xl font-bold text-white">Timeline</h2>
        </div>
        <div className="relative mx-auto max-w-2xl space-y-8 border-l border-white/10 pl-8">
          {timeline.map((item) => (
            <div key={item.year} className="relative">
              <div className="absolute -left-[calc(2rem+5px)] top-1 h-2.5 w-2.5 rounded-full bg-primary shadow-glow" />
              <p className="font-mono text-xs text-secondary">{item.year}</p>
              <h3 className="mt-1 font-display text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-1 text-sm text-slate-400">{item.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="border-t border-white/5">
        <div className="mb-10 text-center">
          <Eyebrow>Who's behind it</Eyebrow>
          <h2 className="font-display text-3xl font-bold text-white">Team</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <div key={member.name} className="glass rounded-2xl p-6 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary/30 to-accent/30 text-xl font-semibold text-white">
                {member.name.charAt(0)}
              </div>
              <h3 className="mt-4 font-display text-base font-semibold text-white">{member.name}</h3>
              <p className="text-xs text-primary">{member.role}</p>
              <p className="mt-2 text-xs text-slate-400">{member.bio}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
