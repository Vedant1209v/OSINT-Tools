import { BlogPost } from "@/types";

export const blogPosts: BlogPost[] = [
  {
    slug: "subdomain-enumeration-2026",
    title: "Subdomain Enumeration in 2026: Passive vs Active Techniques",
    excerpt: "A practical comparison of passive sources and active brute-forcing for mapping an organization's external footprint.",
    content: [
      "Every engagement starts the same way: you have a root domain and nothing else. The quality of everything downstream — the vulnerabilities you find, the hosts you fuzz, the reports you write — depends on how thoroughly you map that footprint first.",
      "Passive enumeration pulls from sources that already know about your target: certificate transparency logs, historical DNS archives, and search-engine caches. It never touches the target's infrastructure directly, which keeps it quiet, but it can only surface what's already been indexed somewhere else.",
      "Active enumeration flips that tradeoff. Brute-forcing common subdomain names against a target's DNS servers finds hosts that were never publicly indexed, at the cost of generating traffic the target might notice.",
      "In practice, most thorough recon workflows chain both: start passive to build a baseline quickly and quietly, then layer active brute-forcing on top to catch what the passive sources missed. Feeding the combined list into an HTTP prober rounds out the picture by showing which hosts are actually alive.",
    ],
    category: "Reconnaissance", tags: ["recon", "dns", "subdomains"], author: "Maya Chen",
    publishedAt: "2026-06-02", readTime: 7, coverGradient: "from-cyan-500/30 via-violet-500/20 to-transparent",
  },
  {
    slug: "reading-a-malware-sandbox-report",
    title: "How to Read a Malware Sandbox Report Without Getting Lost",
    excerpt: "Sandbox reports can be overwhelming. Here's a structured way to work through one in under ten minutes.",
    content: [
      "A first-time analyst opening a sandbox report often faces a wall of process trees, network calls, and flagged strings with no clear place to start. The good news is that most reports reward a consistent reading order.",
      "Start with the verdict and score, then move straight to the process tree. Ask one question at each node: did this process spawn something it shouldn't have? A word processor spawning a PowerShell instance is far more interesting than either process alone.",
      "Next, check outbound network connections. A handful of unfamiliar domains or IPs contacted shortly after execution are usually the most actionable indicators in the whole report — they're what you'd feed into a blocklist or a threat-intel lookup.",
      "Only after those two passes is it worth reading the dropped-files and string-flag sections in detail. Treating them as confirmation of a hypothesis, rather than the starting point, keeps you from getting lost in noise.",
    ],
    category: "Malware Analysis", tags: ["malware", "sandbox", "triage"], author: "Daniel Osei",
    publishedAt: "2026-05-20", readTime: 6, coverGradient: "from-emerald-500/30 via-cyan-500/20 to-transparent",
  },
  {
    slug: "first-30-days-blue-team",
    title: "Your First 30 Days on a Blue Team: What Actually Matters",
    excerpt: "Skip the theory-first advice. Here's what new SOC analysts should actually focus on in their first month.",
    content: [
      "Most onboarding guides for new SOC analysts front-load frameworks and acronyms. In practice, the analysts who ramp up fastest spend their first month doing something simpler: getting fluent in their own environment's normal.",
      "Baseline traffic, common false-positive alerts, and the quirks of internal tooling matter more in week one than memorizing every MITRE ATT&CK technique. You can't recognize an anomaly until you know what normal looks like.",
      "Shadowing triage on real (low-severity) tickets teaches the actual decision process faster than any tabletop exercise — watching how a senior analyst decides 'escalate' versus 'close as benign' is the skill that takes longest to build.",
      "By week three or four, start pairing that operational fluency with structured frameworks. At that point ATT&CK and detection-engineering concepts click faster because you have real alerts to map them against.",
    ],
    category: "Blue Team", tags: ["soc", "career", "blue-team"], author: "Priya Nair",
    publishedAt: "2026-05-08", readTime: 5, coverGradient: "from-violet-500/30 via-cyan-500/20 to-transparent",
  },
  {
    slug: "ctf-writeup-web-exploitation",
    title: "CTF Writeup: Chaining an SSRF into Internal Metadata Access",
    excerpt: "A step-by-step writeup of a web exploitation challenge that chained a blind SSRF into cloud metadata disclosure.",
    content: [
      "This challenge presented a simple-looking 'fetch preview' feature that let users submit a URL to generate a link preview. The obvious first test — pointing it at an internal address — returned nothing visibly different, suggesting a blind SSRF rather than one with reflected output.",
      "Timing differences between requests to valid and invalid internal hosts confirmed the request was actually being made server-side, even without visible output. That gave enough signal to start probing specific internal ranges rather than guessing blindly.",
      "The turning point was recognizing the hosting environment likely exposed a cloud metadata endpoint on a well-known internal address. Pointing the preview feature there, and reading the response through a side channel the app did expose, surfaced temporary credentials.",
      "The lesson generalizes well beyond this one challenge: any feature that fetches a user-supplied URL server-side deserves a look for SSRF, and cloud metadata endpoints are consistently one of the highest-value internal targets once SSRF is confirmed.",
    ],
    category: "CTF", tags: ["ctf", "ssrf", "writeup"], author: "Diego Fuentes",
    publishedAt: "2026-04-27", readTime: 8, coverGradient: "from-cyan-400/30 via-emerald-400/20 to-transparent",
  },
  {
    slug: "linux-hardening-checklist",
    title: "A Practical Linux Hardening Checklist for Small Teams",
    excerpt: "You don't need a full CIS benchmark run to meaningfully harden a server. Start here.",
    content: [
      "Full CIS benchmark compliance is a worthwhile long-term goal, but it's also long enough to stall smaller teams before they harden anything at all. A shorter, high-impact checklist gets real security wins shipped this week.",
      "Disabling password-based SSH login in favor of keys, removing unused packages, and enabling automatic security updates close off some of the most commonly exploited paths with minimal ongoing maintenance burden.",
      "Least-privilege service accounts and a basic host firewall default-denying inbound traffic handle most of what remains from a 'someone got a foothold, now what' perspective — limiting lateral movement even after an initial compromise.",
      "None of this replaces a full hardening standard eventually, but it converts 'we have no hardening at all' into 'we have a defensible baseline' in an afternoon, which is a meaningfully different risk position.",
    ],
    category: "Linux", tags: ["linux", "hardening", "sysadmin"], author: "Sam Whitfield",
    publishedAt: "2026-04-11", readTime: 6, coverGradient: "from-emerald-500/30 via-violet-500/20 to-transparent",
  },
  {
    slug: "phishing-domain-triage-workflow",
    title: "A Fast Triage Workflow for Suspicious Domains",
    excerpt: "When a suspicious domain lands in your queue, here's an order of checks that balances speed and thoroughness.",
    content: [
      "Analysts under time pressure tend to either over-trust a single tool's verdict or check everything exhaustively regardless of how obvious the domain already looks. A short, ordered checklist beats both extremes.",
      "Start with registration age — freshly registered domains skew heavily toward abuse, and that single data point alone often resolves easy cases in seconds.",
      "If the domain isn't an easy call, a sandboxed page render shows what a victim would actually see, which is far more reliable than guessing from the URL string alone.",
      "Reserve full reputation-engine and multi-source cross-referencing for the genuinely ambiguous cases — that's where the extra time is worth spending, rather than on every domain that crosses the queue.",
    ],
    category: "Threat Intelligence", tags: ["phishing", "triage", "threat-intel"], author: "Maya Chen",
    publishedAt: "2026-03-30", readTime: 5, coverGradient: "from-cyan-500/30 via-cyan-400/10 to-transparent",
  },
];

export function getPostBySlug(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}

export function getRelatedPosts(post: BlogPost, limit = 3) {
  return blogPosts
    .filter((p) => p.slug !== post.slug && p.category === post.category)
    .slice(0, limit);
}
