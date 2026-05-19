"use client"
import { useState } from "react";
import { ChevronLeft, ChevronRight, Play, Volume2, VolumeX } from "lucide-react";
import { VideoSideCard } from "../components/VideoSideCard";

const featured = {
  title: "How Music Affects Your Brain (Plus 11 Artists To Listen To At Work)",
  excerpt: "You've Read All Your Free Member-Only Stories. Become A Member To Get Unlimited Access. Your Membership Fee Supports The Voices You Want To Hear More From.",
  video: "/img/video.mp4",
};

const small = [
  {
    title: "5 Reasons Why You Should Wrap…",
    excerpt: "So, You Finally Went To Your First Boxing Class And Learned The Basics Of The Sport. You Also Learned That It's Recommended To Wrap Your Hands Before Putting On The Gloves. But There Are Times When You Just…",
    image: "/img/boxing2.png",
    thumb: "/img/egg.png",
  },
  {
    title: "Music Genre Classification With…",
    excerpt: "A Guide To Analyzing Audio/Music Signals In Python - Music Is Like A Mirror, And It Tells People A Lot About Who You Are And What You Care About, Whether You Like It Or Not. You've Read All Your Free…",
    image: "/img/headphone2.png",
    thumb: "/img/laptop2.png",
  },
];

export function LatestVideos() {
  const [muted, setMuted] = useState(true);

  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-4 w-1 rounded-sm bg-red-500" />
          <h2 className="text-lg font-bold text-neutral-900">Latest Videos</h2>
        </div>
        <div className="flex gap-2">
          <button className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 hover:bg-neutral-200">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 hover:bg-neutral-200">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        {/* Featured video */}
        <article className="relative overflow-hidden rounded-2xl">
          <video
            src={featured.video}
            autoPlay
            muted={muted}
            loop
            playsInline
            className="h-full w-full object-cover lg:min-h-[420px]"
          />
          <div className="absolute inset-0 bg-fuchsia-700/40" />
          <div className="absolute inset-0 flex flex-col justify-end p-6">
            <button
              onClick={() => setMuted(!muted)}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur"
            >
              {muted
                ? <VolumeX className="h-4 w-4 text-neutral-800" />
                : <Volume2 className="h-4 w-4 text-neutral-800" />
              }
            </button>
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 backdrop-blur">
                <Play className="ml-1 h-7 w-7 fill-red-500 text-red-500" />
              </div>
            </div>
            <div className="rounded-xl bg-white/15 p-4 backdrop-blur-md">
              <h3 className="text-base font-bold text-white">{featured.title}</h3>
              <p className="mt-2 line-clamp-3 text-xs text-white/85">{featured.excerpt}</p>
            </div>
          </div>
        </article>

        {/* Side cards */}
        <div className="flex flex-col gap-5 lg:h-[420px]">
          {small.map((s) => (
            <VideoSideCard
              key={s.title}
              title={s.title}
              excerpt={s.excerpt}
              image={s.image}
              thumb={s.thumb}
            />
          ))}
        </div>
      </div>
    </section>
  );
}