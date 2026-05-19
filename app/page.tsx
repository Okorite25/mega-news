import { LoadingScreen } from "./components/LoadingScreen";
import { CategoryScroller } from "./components/CategoryScroller";
import { HeroSection } from "./components/HeroSection";
import { LatestVideos } from "./components/LatestVideos";
import { NewPosts } from "./components/NewPosts";
import { PopularPosts } from "./components/PopularPosts";
import { Sports } from "./components/Sports";
import { TopPosts } from "./components/TopPosts";
import { TrendyPosts } from "./components/TrendyPosts";
import { Weather } from "./components/Weather";

export default function Page() {
  return (
    <>
      <LoadingScreen />
      <div className="bg-white">
        <CategoryScroller />
        <HeroSection />
        <PopularPosts />
        <Sports />
        <NewPosts />
        <div className="bg-neutral-200">
          <LatestVideos />
        </div>
        <TrendyPosts />
        <div className="bg-neutral-200">
          <Weather />
        </div>
        <TopPosts />
      </div>
    </>
  );
}