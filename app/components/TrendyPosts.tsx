import { ChevronLeft, ChevronRight } from "lucide-react";
import { SectionCard } from "../components/SectionCards";

type Post = {
  title: string;
  excerpt: string;
  image: string;
  author: string;
  avatar: string;
  date: string;
};

const posts: Post[] = [
  {
    title: "How To Build A Self-Driving Car In One Month",
    excerpt: "Can I Learn The Necessary Computer Science To Build The Software Part Of A Self-Driving Car In…",
    image: "/img/bluecar1.png",
    author: "Mary",
    avatar: "/img/avatar12.png",
    date: "July 14 , 2022",
  },
  {
    title: "Self-Improvement Has Become An Extreme…",
    excerpt: "What We're Told We Must Do Each Day To Develop And Be Successful Has Gone Out Of Control. We…",
    image: "/img/selfI.png",
    author: "James",
    avatar: "/img/avatar5.png",
    date: "July 14 , 2022",
  },
  {
    title: "10 Cooking Lessons To Use In Everyday Life",
    excerpt: "I Recently Stumbled Upon This Quote By Paul Theroux: 'Cooking Requires Confident Guesswork…",
    image: "/img/cookinglesson2.png",
    author: "Jon Kantner",
    avatar: "/img/avatar11.png",
    date: "July 14 , 2022",
  },
  {
    title: "Typography Can Make Or Break Your Design…",
    excerpt: "One Of The Most Important Skills You Can Learn As A Designer Is How To Choose Type. This Is…",
    image: "/img/typo1.png",
    author: "Robert",
    avatar: "/img/avatar1.png",
    date: "July 14 , 2022",
  },
];

export function TrendyPosts() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-4 w-1 rounded-sm bg-red-500" />
          <h2 className="text-lg font-bold text-neutral-900">Trendy Posts</h2>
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

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {posts.map((p) => (
          <SectionCard key={p.title} {...p} showBookmark />
        ))}
      </div>
    </section>
  );
}