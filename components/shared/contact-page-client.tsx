
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import {
  Mail,
  MapPin,
  Github,
  Send,
  User,
  ShieldCheck,
  Loader2,
} from "lucide-react";

import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(100),

  email: z.string().trim().email("Enter a valid email address"),

  topic: z.enum([
    "General Inquiry",
    "Tool Suggestion",
    "Bug Report",
    "Security Vulnerability",
    "Project Feedback",
    "Collaboration",
    "Other",
  ]),

  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message cannot exceed 2000 characters"),

  "bot-field": z.string().optional(),
});

type ContactForm = z.infer<typeof contactSchema>;

const topics = [
  "General Inquiry",
  "Tool Suggestion",
  "Bug Report",
  "Security Vulnerability",
  "Project Feedback",
  "Collaboration",
  "Other",
];

const inputClass =
  "w-full rounded-lg border border-white/10 bg-surface/60 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-primary/50";

export function ContactPageClient() {
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      topic: "General Inquiry",
      "bot-field": "",
    },
  });

  async function onSubmit(data: ContactForm) {
    try {
      const body = new URLSearchParams({
        "form-name": "cyberintelx-contact",
        name: data.name,
        email: data.email,
        topic: data.topic,
        message: data.message,
        "bot-field": data["bot-field"] || "",
      });

      const response = await fetch("/contact-form.html", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: body.toString(),
      });

      console.log("HTTP Status:", response.status);

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      toast({
        title: "Message submitted",
        description: "Thank you for contacting CyberIntelX.",
        variant: "success",
      });

      reset();

    } catch (error) {
      console.error("Contact form error:", error);

      toast({
        title: "Unable to send message",
        description:
          error instanceof Error
            ? error.message
            : "Unknown error",
      });
    }
  }

return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">

      {/* Page Heading */}

      <div className="mb-12 text-center">
        <p className="mb-3 font-mono text-xs uppercase tracking-widest text-secondary">
          Connect with the developer
        </p>

        <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
          Get in Touch
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-slate-400">
          Have a question, tool suggestion, project
          feedback or security concern? Connect with
          CyberIntelX.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">

        {/* Contact Information */}

        <div className="space-y-5">

          {/* Developer */}

          <div className="glass rounded-2xl p-6">
            <User className="h-6 w-6 text-primary" />

            <h3 className="mt-3 font-semibold text-white">
              Developer
            </h3>

            <p className="mt-2 font-medium text-white">
              Vedant Santosh Landge
            </p>

            <p className="mt-1 text-sm text-primary">
              Founder &amp; Developer
            </p>

            <p className="mt-2 text-sm text-slate-400">
              Cybersecurity and OSINT Enthusiast
            </p>
          </div>

          {/* Email */}

          <div className="glass rounded-2xl p-6">
            <Mail className="h-6 w-6 text-primary" />

            <h3 className="mt-3 font-semibold text-white">
              Email
            </h3>

            <a
              href="mailto:landgevedant24@gmail.com"
              className="mt-2 block break-all text-sm text-slate-400 transition-colors hover:text-primary"
            >
              landgevedant24@gmail.com
            </a>
          </div>

          {/* GitHub */}

          <div className="glass rounded-2xl p-6">
            <Github className="h-6 w-6 text-primary" />

            <h3 className="mt-3 font-semibold text-white">
              GitHub
            </h3>

            <a
              href="https://github.com/Vedant1209v"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 block text-sm text-slate-400 transition-colors hover:text-primary"
            >
              github.com/Vedant1209v
            </a>
          </div>

          {/* Location */}

          <div className="glass rounded-2xl p-6">
            <MapPin className="h-6 w-6 text-secondary" />

            <h3 className="mt-3 font-semibold text-white">
              Location
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              Maharashtra, India
            </p>
          </div>

        </div>

        {/* Contact Form */}

        <form
          name="cyberintelx-contact"
          method="POST"
          onSubmit={handleSubmit(onSubmit)}
          className="glass space-y-5 rounded-2xl p-6 sm:p-8"
        >
          <input
            type="hidden"
            name="form-name"
            value="cyberintelx-contact"
          />

          {/* Anti-spam Honeypot */}

          <div hidden>
            <label>
              Leave this field empty
              <input
                {...register("bot-field")}
                tabIndex={-1}
                autoComplete="off"
              />
            </label>
          </div>

          <div className="mb-6">
            <h2 className="font-display text-2xl font-bold text-white">
              Send a Message
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Fill in the details below to contact the
              developer.
            </p>
          </div>

          {/* Full Name */}

          <div>
            <label
              htmlFor="contact-name"
              className="mb-2 block text-sm text-slate-300"
            >
              Full Name
            </label>

            <input
              id="contact-name"
              {...register("name")}
              autoComplete="name"
              placeholder="Enter your full name"
              className={cn(
                inputClass,
                errors.name && "border-red-400/60"
              )}
            />

            {errors.name && (
              <p className="mt-1 text-xs text-red-400">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Email Address */}

          <div>
            <label
              htmlFor="contact-email"
              className="mb-2 block text-sm text-slate-300"
            >
              Email Address
            </label>

            <input
              id="contact-email"
              type="email"
              {...register("email")}
              autoComplete="email"
              placeholder="Enter your email address"
              className={cn(
                inputClass,
                errors.email && "border-red-400/60"
              )}
            />

            {errors.email && (
              <p className="mt-1 text-xs text-red-400">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Topic */}

          <div>
            <label
              htmlFor="contact-topic"
              className="mb-2 block text-sm text-slate-300"
            >
              Topic
            </label>

            <select
              id="contact-topic"
              {...register("topic")}
              className={inputClass}
            >
              {topics.map((topic) => (
                <option
                  key={topic}
                  value={topic}
                  className="bg-slate-900 text-white"
                >
                  {topic}
                </option>
              ))}
            </select>

            {errors.topic && (
              <p className="mt-1 text-xs text-red-400">
                {errors.topic.message}
              </p>
            )}
          </div>

          {/* Message */}

          <div>
            <label
              htmlFor="contact-message"
              className="mb-2 block text-sm text-slate-300"
            >
              Message
            </label>

            <textarea
              id="contact-message"
              {...register("message")}
              rows={6}
              maxLength={2000}
              placeholder="Write your message here..."
              className={cn(
                inputClass,
                "resize-y",
                errors.message && "border-red-400/60"
              )}
            />

            {errors.message && (
              <p className="mt-1 text-xs text-red-400">
                {errors.message.message}
              </p>
            )}
          </div>

          {/* Submit Button */}

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending Message...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Send Message
              </>
            )}
          </Button>

          <p className="text-center text-xs leading-relaxed text-slate-500">
            Your details will be submitted to the contact
            form service. Do not include passwords, API
            keys or other sensitive information.
          </p>

        </form>

      </div>

      {/* Responsible Disclosure */}

      <div className="glass mt-10 rounded-2xl p-6 sm:p-8">
        <div className="flex items-start gap-4">

          <ShieldCheck className="h-8 w-8 shrink-0 text-primary" />

          <div>
            <h2 className="font-display text-lg font-semibold text-white">
              Responsible Vulnerability Disclosure
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              If you discover a security vulnerability
              affecting CyberIntelX, please report it
              privately to the developer. Avoid accessing
              other users&apos; data or performing
              destructive security tests.
            </p>

            <a
              href="mailto:landgevedant24@gmail.com?subject=CyberIntelX%20Security%20Report"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              <Mail className="h-4 w-4" />
              Report a Security Issue
            </a>
          </div>

        </div>
      </div>

    </div>
  );
}

