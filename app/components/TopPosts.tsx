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
    title: "House Boating On Lake Shasta",
    excerpt: "The Best Way To Spend A Long 4th Of July Weekend. Wake Boarding, Swimming, Barbecues,…",
    image: "/img/boating.png",
    author: "James",
    avatar: "/img/avatar8.png",
    date: "July 14 , 2022",
  },
  {
    title: "How To Choose The Right Laptop For…",
    excerpt: "Choosing The Right Laptop For Programming Can Be A Tough Process. It's Easy To Get Confused…",
    image: "/img/laptop2.png",
    author: "Robert",
    avatar: "/img/avatar12.png",
    date: "July 14 , 2022",
  },
  {
    title: "Why Buying A New Car Makes More Sense…",
    excerpt: "Many Experts Will Tell You Buying Used Cars Is Best For Your Long-Term Financial Health. Here's…",
    image: "/img/redcar2.png",
    author: "Mary",
    avatar: "/img/avatar12.png",
    date: "July 14 , 2022",
  },
  {
    title: "Lasagna Is But A Pasta Cake",
    excerpt: "Re-Envision The Description Of A Common Food From A Different Perspective — It Is … Pasta Cake…",
    image: "/img/noodles2.png",
    author: "Jon Kantner",
    avatar: "/img/avatar7.png",
    date: "July 14 , 2022",
  },
];

export function TopPosts() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-4 w-1 rounded-sm bg-red-500" />
          <h2 className="text-lg font-bold text-neutral-900">Top Posts</h2>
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
          <SectionCard key={p.title} {...p} />
        ))}
      </div>
    </section>
  );
}