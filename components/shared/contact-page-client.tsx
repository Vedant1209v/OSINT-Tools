"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, MapPin, Github, Twitter, Linkedin, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email address"),
  topic: z.enum(["General", "Tool Suggestion", "Partnership", "Bug Report"]),
  message: z.string().min(10, "Message must be at least 10 characters").max(2000),
});

type ContactForm = z.infer<typeof contactSchema>;

export function ContactPageClient() {
  const { toast } = useToast();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: { topic: "General" },
  });

  async function onSubmit(data: ContactForm) {
    await new Promise((r) => setTimeout(r, 700));
    toast({ title: "Message sent", description: "We'll get back to you within 2 business days.", variant: "success" });
    reset();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-12 text-center">
        <h1 className="font-display text-4xl font-bold text-white">Get in Touch</h1>
        <p className="mx-auto mt-3 max-w-xl text-slate-400">
          Questions, tool suggestions, or partnership ideas — we read every message.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6">
          <div className="glass rounded-2xl p-6">
            <Mail className="h-5 w-5 text-primary" />
            <h3 className="mt-3 font-semibold text-white">Email</h3>
            <p className="mt-1 text-sm text-slate-400">hello@osinthub.example.com</p>
          </div>
          <div className="glass rounded-2xl p-6">
            <MapPin className="h-5 w-5 text-secondary" />
            <h3 className="mt-3 font-semibold text-white">Location</h3>
            <p className="mt-1 text-sm text-slate-400">Remote-first, community contributors worldwide</p>
          </div>
          <div className="glass flex aspect-video items-center justify-center rounded-2xl">
            <p className="text-sm text-slate-500">Map placeholder</p>
          </div>
          <div className="flex gap-3">
            {[Github, Twitter, Linkedin].map((Icon, i) => (
              <a key={i} href="#" aria-label="Social link" className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-400 hover:border-primary/40 hover:text-primary">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="glass space-y-5 rounded-2xl p-6 sm:p-8">
          <div>
            <label className="mb-1.5 block text-sm text-slate-300">Name</label>
            <input
              {...register("name")}
              className={cn(
                "w-full rounded-lg border border-white/10 bg-surface/60 px-4 py-2.5 text-sm text-white outline-none focus:border-primary/50",
                errors.name && "border-red-400/60"
              )}
              placeholder="Jane Doe"
            />
            {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}
          </div>

          <div>
            <label className="mb-1.5 block text-sm text-slate-300">Email</label>
            <input
              {...register("email")}
              className={cn(
                "w-full rounded-lg border border-white/10 bg-surface/60 px-4 py-2.5 text-sm text-white outline-none focus:border-primary/50",
                errors.email && "border-red-400/60"
              )}
              placeholder="jane@company.com"
            />
            {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
          </div>

          <div>
            <label className="mb-1.5 block text-sm text-slate-300">Topic</label>
            <select
              {...register("topic")}
              className="w-full rounded-lg border border-white/10 bg-surface/60 px-4 py-2.5 text-sm text-white outline-none focus:border-primary/50"
            >
              <option>General</option>
              <option>Tool Suggestion</option>
              <option>Partnership</option>
              <option>Bug Report</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-sm text-slate-300">Message</label>
            <textarea
              {...register("message")}
              rows={5}
              className={cn(
                "w-full rounded-lg border border-white/10 bg-surface/60 px-4 py-2.5 text-sm text-white outline-none focus:border-primary/50",
                errors.message && "border-red-400/60"
              )}
              placeholder="Tell us what's on your mind..."
            />
            {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>}
          </div>

          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isSubmitting ? "Sending..." : (<><Send className="h-4 w-4" /> Send Message</>)}
          </Button>
        </form>
      </div>
    </div>
  );
}
