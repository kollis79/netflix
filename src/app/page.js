import HeroSection from "./sections/hero-section";
import TrendingSection from "./sections/Trending-section";


export default function Home() {
  return (
    <div className="bg-black">
      <HeroSection />
      <TrendingSection />
    </div>
  );
}
