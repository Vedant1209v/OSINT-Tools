import type { Metadata } from "next";
import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import { blogPosts } from "@/data/blog";
import { formatDate } from "@/lib/utils";
import { Section, Eyebrow, Badge } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Blog",
  description: "Cybersecurity articles, writeups, tutorials, and threat research covering red team, blue team, CTF, and Linux topics.",
};

export default function BlogPage() {
  return (
    <Section>
      <div className="mb-10 text-center">
        <Eyebrow>Research & writeups</Eyebrow>
        <h1 className="font-display text-4xl font-bold text-white">The OSINTHub Blog</h1>
        <p className="mx-auto mt-3 max-w-xl text-slate-400">
          Tutorials, CTF writeups, and field notes from reconnaissance, blue team, and red team work.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="glass neon-border group flex flex-col overflow-hidden rounded-2xl transition-transform hover:-translate-y-1"
          >
            <div className={`h-36 bg-gradient-to-br ${post.coverGradient} relative`}>
              <div className="absolute inset-0 cyber-grid opacity-40" />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <Badge className="mb-3 w-fit">{post.category}</Badge>
              <h2 className="font-display text-lg font-semibold text-white line-clamp-2">{post.title}</h2>
              <p className="mt-2 flex-1 text-sm text-slate-400 line-clamp-3">{post.excerpt}</p>
              <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                <span>{formatDate(post.publishedAt)}</span>
                <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime} min read</span>
              </div>
              <span className="mt-3 flex items-center gap-1 text-sm font-medium text-primary group-hover:underline">
                Read article <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}
