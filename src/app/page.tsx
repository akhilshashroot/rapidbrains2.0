import Hero from "@/components/common/hero";
import MainContent from "@/components/layout/main-content";
import { HOME_CONTENT } from "@/constants/home";

export default function HomePage() {
  return (
    <MainContent>
      <Hero heading={HOME_CONTENT.heading} subtitle={HOME_CONTENT.subtitle} />
    </MainContent>
  );
}
