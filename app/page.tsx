import { Hero } from "@/components/home/hero";
import { StatsSection } from "@/components/home/stats-section";
import { FeaturedTools } from "@/components/home/featured-tools";
import { CategoryGrid } from "@/components/home/category-grid";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsSection />
      <FeaturedTools />
      <CategoryGrid />
    </>
  );
}
