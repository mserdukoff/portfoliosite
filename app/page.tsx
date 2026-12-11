import { HomeHero } from "@/components/home/home-hero";
import { AboutTeaser, OnLanguage, SelectedWork, Writing } from "@/components/home/home-sections";

/** About → Work → On language → Writing → Contact (footer). */
export default function HomePage() {
  return (
    <>
      <HomeHero />
      <AboutTeaser />
      <SelectedWork />
      <OnLanguage />
      <Writing count={3} />
    </>
  );
}
