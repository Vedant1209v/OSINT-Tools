import { Category } from "@/types";

export const categories: Category[] = [
  { slug: "osint", name: "OSINT", description: "Open-source intelligence gathering across public data sources.", icon: "Search" },
  { slug: "malware-analysis", name: "Malware Analysis", description: "Sandboxing, detonation, and static/dynamic malware inspection.", icon: "Bug" },
  { slug: "reconnaissance", name: "Reconnaissance", description: "Attack-surface mapping and target enumeration.", icon: "Radar" },
  { slug: "dns", name: "DNS", description: "DNS records, subdomains, and resolver intelligence.", icon: "Globe" },
  { slug: "certificates", name: "Certificates", description: "TLS certificate transparency and PKI lookups.", icon: "ShieldCheck" },
  { slug: "threat-intelligence", name: "Threat Intelligence", description: "IOC enrichment, feeds, and adversary tracking.", icon: "AlertTriangle" },
  { slug: "ctf", name: "CTF", description: "Capture-the-flag ranges and practice challenges.", icon: "Flag" },
  { slug: "learning", name: "Learning", description: "Structured courses and guided security training.", icon: "GraduationCap" },
  { slug: "bug-bounty", name: "Bug Bounty", description: "Vulnerability research and disclosure programs.", icon: "Bug" },
  { slug: "cloud-security", name: "Cloud Security", description: "Cloud posture, misconfiguration, and IAM review.", icon: "Cloud" },
  { slug: "network-security", name: "Network Security", description: "Traffic inspection, scanning, and network defense.", icon: "Network" },
  { slug: "red-team", name: "Red Team", description: "Offensive simulation and adversary emulation tooling.", icon: "Swords" },
  { slug: "blue-team", name: "Blue Team", description: "Detection engineering, monitoring, and response.", icon: "ShieldHalf" },
  { slug: "reverse-engineering", name: "Reverse Engineering", description: "Binary analysis, disassembly, and decompilation.", icon: "Cpu" },
  { slug: "digital-forensics", name: "Digital Forensics", description: "Evidence acquisition and incident investigation.", icon: "FileSearch" },
  { slug: "linux", name: "Linux", description: "Linux-native security tooling and hardening.", icon: "Terminal" },
  { slug: "programming", name: "Programming", description: "Frameworks and libraries for building security tools.", icon: "Code2" },
  { slug: "password-security", name: "Password Security", description: "Credential exposure checks and password hygiene.", icon: "KeyRound" },
  { slug: "email-security", name: "Email Security", description: "Mail authentication, phishing, and header analysis.", icon: "Mail" },
  { slug: "wireless-security", name: "Wireless Security", description: "Wi-Fi and RF auditing tooling.", icon: "Wifi" },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}
