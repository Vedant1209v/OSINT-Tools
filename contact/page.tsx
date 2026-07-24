import type { Metadata } from "next";
import { ContactPageClient } from "@/components/shared/contact-page-client";

export const metadata: Metadata = {
  title: "Contact",
  description: "Reach out with questions, tool suggestions, or partnership ideas.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
