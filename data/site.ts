import { Testimonial, FaqItem, TeamMember, TimelineItem } from "@/types";

export const testimonials: Testimonial[] = [
  { name: "Renee Adler", role: "SOC Analyst, Fintech", quote: "I stopped keeping a personal bookmarks folder for recon tools the week I found this. It's the first tab I open on any new engagement." },
  { name: "Tomás Rivera", role: "Bug Bounty Hunter", quote: "The category filtering saves me real time. I can go from 'I need a passive DNS source' to three good options in a few seconds." },
  { name: "Aiko Tanaka", role: "Security Engineering Lead", quote: "We point new hires here during onboarding instead of writing our own tool list from scratch. It's more current than what we had." },
  { name: "Jonas Berg", role: "Independent Pentester", quote: "The comparison of advantages and limitations on each tool page is what sold me — most directories just list a name and a link." },
];

export const faqs: FaqItem[] = [
  { question: "Is this directory free to use?", answer: "Yes. Browsing, searching, and reading every tool and article on this site is free. Some of the third-party tools listed have their own free, freemium, or paid tiers, which we note on each tool page." },
  { question: "Do you host or run any of these tools?", answer: "No. We're a curated directory and knowledge base — every 'Visit Website' link sends you to the tool's own official site. We don't proxy, mirror, or operate any of the listed services." },
  { question: "How are tools chosen for the directory?", answer: "We prioritize tools that are widely used by the security community, actively maintained, and reputable. Each listing is reviewed periodically to keep descriptions and links current." },
  { question: "Can I suggest a tool to be added?", answer: "Yes — use the contact form and select 'Tool Suggestion' as the topic. Include the tool name, official site, and a short note on what it's used for." },
  { question: "Do I need an account to save favorites?", answer: "The dashboard demo in this build stores favorites and bookmarks in memory for the session. A production deployment would connect this to real user accounts." },
  { question: "Is it legal to use the tools listed here?", answer: "The tools themselves are legitimate and widely used by security professionals. Legality depends entirely on how and against what you use them — always have explicit authorization before scanning or testing any system you don't own." },
];

export const team: TeamMember[] = [
  { name: "Elena Vasquez", role: "Founder & Editor-in-Chief", bio: "Former SOC lead who started this directory as an internal wiki before opening it up publicly." },
  { name: "Marcus Webb", role: "Security Content Lead", bio: "Focuses on keeping tool descriptions and category mappings accurate as the tools themselves evolve." },
  { name: "Sana Malik", role: "Community & Bug Bounty Liaison", bio: "Runs outreach with the bug-bounty and CTF communities to source new tool suggestions." },
  { name: "Owen Park", role: "Platform Engineer", bio: "Builds and maintains the directory itself, including search, filtering, and the dashboard." },
];

export const timeline: TimelineItem[] = [
  { year: "2023", title: "Internal spreadsheet", description: "Started as a shared spreadsheet of go-to OSINT and recon links for a small security team." },
  { year: "2024", title: "First public directory", description: "Opened the list publicly as a simple searchable page after repeated requests from the community." },
  { year: "2025", title: "Categories & tool pages", description: "Added structured categories, detailed tool pages, and the first blog posts and writeups." },
  { year: "2026", title: "Dashboard & personalization", description: "Introduced favorites, bookmarks, and a personal dashboard for tracking tools across engagements." },
];

export const siteStats = [
  { label: "Tools indexed", value: 57 },
  { label: "Categories", value: 20 },
  { label: "Articles published", value: 6 },
  { label: "Monthly visitors", value: 42000 },
];
