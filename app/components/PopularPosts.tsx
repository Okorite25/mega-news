import { ChevronLeft, ChevronRight } from "lucide-react";
import { PopularCard } from "../components/PopularCard";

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
    title: "Opening Day Of Boating Season, Seattle WA",
    excerpt: "Of Course The Puget Sound Is Very Watery, And Where There Is Water, There Are Boats. Today Is…",
    image: "/img/boating.png",
    author: "James",
    avatar: "/img/avatar1.png",
    date: "August 18 , 2022",
  },
  {
    title: "How To Choose The Right Laptop For Programming",
    excerpt: "Choosing The Right Laptop For Programming Can Be A Tough Process. It's Easy To Get Confused…",
    image: "/img/laptop.png",
    author: "Louis Hoebregts",
    avatar: "/img/avatar2.png",
    date: "July 25 , 2022",
  },
  {
    title: "How We Built The First Real Self-Driving Car",
    excerpt: "Electric Self-Driving Cars Will Save Millions Of Lives And Significantly Accelerate The World's…",
    image: "/img/car2.png",
    author: "Mary",
    avatar: "/img/avatar3.png",
    date: "July 14 , 2022",
  },
  {
    title: "How To Persuade Your Parents To Buy Fast Food",
    excerpt: "Parents Often Don't Want To Buy Fast Food. They May Be Worried That It's Too Expensive, Unhealth…",
    image: "/img/pizza2.png",
    author: "Jon Kantner",
    avatar: "/img/avatar4.png",
    date: "May 10 , 2022",
  },
];

export function PopularPosts() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-4 w-1 rounded-sm bg-red-500" />
          <h2 className="text-lg font-bold text-neutral-900">Popular Posts</h2>
        </div>
        <div className="flex gap-2">
          <button
            aria-label="Previous"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            aria-label="Next"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {posts.map((p) => (
          <PopularCard key={p.title} {...p} />
        ))}
      </div>
    </section>
  );
}