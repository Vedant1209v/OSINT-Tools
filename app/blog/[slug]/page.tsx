import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, ArrowLeft } from "lucide-react";
import { blogPosts, getPostBySlug, getRelatedPosts } from "@/data/blog";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/primitives";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post not found" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  const related = getRelatedPosts(post);

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <Link href="/blog" className="mb-8 flex items-center gap-1.5 text-sm text-slate-400 hover:text-primary">
        <ArrowLeft className="h-4 w-4" /> Back to blog
      </Link>

      <Badge className="mb-4">{post.category}</Badge>
      <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">{post.title}</h1>

      <div className="mt-4 flex items-center gap-4 text-sm text-slate-500">
        <span>By {post.author}</span>
        <span>·</span>
        <span>{formatDate(post.publishedAt)}</span>
        <span>·</span>
        <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {post.readTime} min read</span>
      </div>

      <div className={`mt-8 h-52 rounded-2xl bg-gradient-to-br ${post.coverGradient} relative overflow-hidden`}>
        <div className="absolute inset-0 cyber-grid opacity-40" />
      </div>

      <div className="prose prose-invert mt-10 max-w-none space-y-5 text-slate-300">
        {post.content.map((paragraph, i) => (
          <p key={i} className="leading-relaxed">{paragraph}</p>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <span key={tag} className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-400">#{tag}</span>
        ))}
      </div>

      {related.length > 0 && (
        <div className="mt-16 border-t border-white/5 pt-10">
          <h2 className="font-display text-xl font-semibold text-white">Related Articles</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} href={`/blog/${r.slug}`} className="glass rounded-xl p-4 hover:border-primary/40">
                <p className="text-sm font-medium text-white line-clamp-2">{r.title}</p>
                <p className="mt-1 text-xs text-slate-500">{formatDate(r.publishedAt)}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
