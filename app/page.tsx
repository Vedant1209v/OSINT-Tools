import { Hero } from "@/components/home/hero";
import { StatsSection } from "@/components/home/stats-section";
import { FeaturedTools } from "@/components/home/featured-tools";
import { CategoryGrid } from "@/components/home/category-grid";
import { NewsSection } from "@/components/home/news-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { FaqSection } from "@/components/home/faq-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsSection />
      <FeaturedTools />
      <CategoryGrid />
      <NewsSection />
      <TestimonialsSection />
      <FaqSection />
    </>
  );
}
