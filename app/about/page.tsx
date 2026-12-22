
import type { Metadata } from "next";

import {
  Target,
  Eye,
  Zap,
  ShieldCheck,
  Users,
  Search,
  Github,
  GraduationCap,
  Code2,
} from "lucide-react";

import { Section, Eyebrow } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "About CyberIntelX",
  description:
    "Learn about CyberIntelX, its mission, vision, features and developer Vedant Santosh Landge.",
};

const features = [
  {
    icon: Search,
    title: "Live Search & Filters",
    description:
      "Discover cybersecurity tools by name, category, pricing or difficulty.",
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity Resources",
    description:
      "Explore organized resources for OSINT, reconnaissance, threat intelligence and security research.",
  },
  {
    icon: Zap,
    title: "Fast & Focused Experience",
    description:
      "Access essential tool information through a modern and responsive interface.",
  },
  {
    icon: Users,
    title: "Built for Security Learners",
    description:
      "Designed for students, cybersecurity enthusiasts, ethical hackers and security professionals.",
  },
];

const skills = [
  "Cybersecurity",
  "OSINT",
  "Threat Intelligence",
  "Python",
  "Full-Stack Development",
  "VAPT",
  "Networking",
  "Linux",
];

export default function AboutPage() {
  return (
    <div>

      {/* About CyberIntelX */}

      <Section className="pb-8 text-center">
        <Eyebrow>About CyberIntelX</Eyebrow>

        <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
          Discover. Analyze. Investigate. Defend.
        </h1>

        <p className="mx-auto mt-5 max-w-3xl text-lg text-slate-400">
          Cybersecurity OSINT, Threat Intelligence
          &amp; Reconnaissance Platform
        </p>

        <p className="mx-auto mt-4 max-w-3xl leading-relaxed text-slate-400">
          CyberIntelX is an academic cybersecurity project
          developed to simplify the discovery, comparison
          and responsible use of cybersecurity tools.

          The platform brings together resources for
          open-source intelligence, reconnaissance,
          vulnerability assessment, digital investigations
          and threat intelligence in a centralized interface.
        </p>

        <p className="mx-auto mt-4 max-w-3xl leading-relaxed text-slate-400">
          It aims to bridge the gap between theoretical
          cybersecurity education and practical security
          research through an accessible web and Android
          application.
        </p>
      </Section>

      {/* Mission and Vision */}

      <Section className="border-t border-white/5">
        <div className="grid gap-6 sm:grid-cols-2">

          <div className="glass rounded-2xl p-8">
            <Target className="h-8 w-8 text-primary" />

            <h2 className="mt-4 font-display text-xl font-semibold text-white">
              Mission
            </h2>

            <p className="mt-2 leading-relaxed text-slate-400">
              To make cybersecurity tools and resources
              accessible, organized and easier to understand
              while promoting ethical security research,
              practical learning and responsible digital
              investigations.
            </p>
          </div>

          <div className="glass rounded-2xl p-8">
            <Eye className="h-8 w-8 text-secondary" />

            <h2 className="mt-4 font-display text-xl font-semibold text-white">
              Vision
            </h2>

            <p className="mt-2 leading-relaxed text-slate-400">
              To develop a comprehensive cybersecurity
              intelligence platform that empowers students,
              researchers and security professionals through
              technology, innovation and continuous learning.
            </p>
          </div>

        </div>
      </Section>

      {/* Platform Features */}

      <Section className="border-t border-white/5">
        <div className="mb-10 text-center">
          <Eyebrow>Why CyberIntelX</Eyebrow>

          <h2 className="font-display text-3xl font-bold text-white">
            Platform Features
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="glass neon-border rounded-2xl p-6"
            >
              <f.icon className="h-6 w-6 text-primary" />

              <h3 className="mt-3 font-display text-base font-semibold text-white">
                {f.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Developer Profile */}

      <Section className="border-t border-white/5">
        <div className="mb-10 text-center">
          <Eyebrow>Who is behind CyberIntelX</Eyebrow>

          <h2 className="font-display text-3xl font-bold text-white">
            Meet the Developer
          </h2>
        </div>

        <div className="mx-auto max-w-lg">

          <div className="glass neon-border rounded-3xl p-8 text-center sm:p-10">

            {/* Profile Avatar */}

            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-primary/30 bg-gradient-to-br from-primary/30 to-accent/30 text-3xl font-bold text-white shadow-glow">
              VL
            </div>

            {/* Developer Name */}

            <h3 className="mt-6 font-display text-2xl font-bold text-white">
              Vedant Santosh Landge
            </h3>

            <p className="mt-2 font-medium text-primary">
              Founder &amp; Developer
            </p>

            {/* Academic Information */}

            <div className="mt-5 flex flex-col items-center gap-2 text-sm text-slate-400">

              <GraduationCap className="h-6 w-6 text-primary" />

              <p>B.Sc. Computer Applications</p>

              <p>
                Mulund College of Commerce (Autonomous)
              </p>

            </div>

            {/* Developer Biography */}

            <p className="mt-6 text-sm leading-relaxed text-slate-400">
              Cybersecurity enthusiast and developer focused
              on open-source intelligence, threat intelligence,
              ethical hacking, network security and secure
              application development.
            </p>

            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              Developed CyberIntelX as an academic capstone
              project to make cybersecurity resources more
              accessible and support practical security learning.
            </p>

            {/* Technical Skills */}

            <div className="mt-6 border-t border-white/10 pt-6">

              <div className="mb-4 flex items-center justify-center gap-2">
                <Code2 className="h-5 w-5 text-primary" />

                <h4 className="font-semibold text-white">
                  Technical Interests &amp; Skills
                </h4>
              </div>

              <div className="flex flex-wrap justify-center gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs text-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>

            </div>

            {/* GitHub Profile */}

            <div className="mt-8 flex justify-center">

              <a
                href="https://github.com/Vedant1209v"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-primary/40 px-6 py-3 text-sm font-semibold text-primary transition-all duration-300 hover:bg-primary hover:text-black"
              >
                <Github className="h-5 w-5" />
                GitHub Profile
              </a>

            </div>

          </div>

        </div>
      </Section>

      {/* Ethical Usage */}

      <Section className="border-t border-white/5 text-center">

        <ShieldCheck className="mx-auto h-10 w-10 text-primary" />

        <h2 className="mt-4 font-display text-2xl font-bold text-white">
          Responsible Cybersecurity
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-400">
          CyberIntelX is intended for educational purposes,
          authorized security assessments and ethical
          cybersecurity research. Users must obtain proper
          authorization before conducting any security
          testing or investigations.
        </p>

      </Section>

    </div>
  );
}
