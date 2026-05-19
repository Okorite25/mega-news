import { ChevronLeft, ChevronRight } from "lucide-react";
import { HeroCard } from "../components/HeroCard";

type Card = {
  title: string;
  excerpt: string;
  image: string;
};

const leftCards: Card[] = [
  {
    title: "How to Drive a Car Safely",
    excerpt: "Ah, The Joy Of The Open Road - It's A Good Feeling. But If You're New To Driving, You May…",
    image: "/img/vehicle.png",
  },
  {
    title: "How to Make Dance Music",
    excerpt: "Download Torrents From Verified Or Trusted Uploaders. If You're A BitTorrent User Looking…",
    image: "/img/listenmusic.png",
  },
];

const featured: Card = {
  title: "Why I Stopped Using Multiple Monitor",
  excerpt: "A Single Monitor Manifesto - Many Developers Believe Multiple Monitors Improve Productivity. Studies Have Proven It, Right? Well, Keep In Mind, Many Of…",
  image: "/img/multiplemonitor.png",
};

export function HeroSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-8">
      <div className="grid gap-5 lg:grid-cols-4">
        {leftCards.map((c) => (
          <article
            key={c.title}
            className="relative overflow-hidden rounded-2xl bg-neutral-100"
          >
            <img src={c.image} alt={c.title} className="h-full w-full object-cover" />
            <HeroCard title={c.title} excerpt={c.excerpt} />
          </article>
        ))}

        <article className="relative overflow-hidden rounded-2xl bg-neutral-900 lg:col-span-2 lg:aspect-auto">
          <img
            src={featured.image}
            alt={featured.title}
            className="h-full w-full object-cover"
          />

          <button
            aria-label="Previous"
            className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-neutral-900 shadow-md hover:bg-white"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            aria-label="Next"
            className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-neutral-900 shadow-md hover:bg-white"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="absolute bottom-6 right-6 flex gap-1.5">
            {[0, 1, 2, 3, 4].map((i) => (
              <span
                key={i}
                className={`h-1.5 rounded-full bg-white transition-all ${
                  i === 3 ? "w-5 opacity-100" : "w-1.5 opacity-60"
                }`}
              />
            ))}
          </div>

          <HeroCard title={featured.title} excerpt={featured.excerpt} />
        </article>
      </div>
    </section>
  );
}