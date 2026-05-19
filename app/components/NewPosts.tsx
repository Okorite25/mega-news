import { ChevronRight } from "lucide-react";
import { NewPostCard } from "../components/NewPostCard";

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
    title: "12 Mobile UX Design Trends For 2018",
    excerpt: "Things Move Quickly In The Mobile App Universe. To Succeed In The Field Of Mobile UX Design, Designers…",
    image: "/img/phone3.png",
    author: "Jon Kantner",
    avatar: "/img/avatar6.png",
    date: "July 14 , 2022",
  },
  {
    title: "No Boat Bottomfish: Jetty Fishing On The…",
    excerpt: "Cast From The Rocks To Bring Home Fresh Fish Tacos In This Iconic Spring And Summer Fishery. - Are You…",
    image: "/img/boat2.png",
    author: "Louis Hoebregts",
    avatar: "/img/avatar7.png",
    date: "July 13 , 2022",
  },
  {
    title: "What A Disabled Squirrel Taught Me About Life…",
    excerpt: "Why It Helps To Know What It's Like, And The Exquisite Beauty Of Empathy These Days, The Wood Patio Area…",
    image: "/img/squirrel2.png",
    author: "James",
    avatar: "/img/avatar8.png",
    date: "July 12 , 2022",
  },
  {
    title: "Becoming A Self-Driving Car & Machine Learning…",
    excerpt: "How I Left My Full-Time Job, Studied At Udacity, And Landed A Job At BMW The Past Year Has Been Quite…",
    image: "/img/car3.png",
    author: "Cassie Evans",
    avatar: "/img/avatar8.png",
    date: "July 12 , 2022",
  },
  {
    title: "How To Become A Master Designer",
    excerpt: "Many Outsiders Believe That Designers Are Unicorns, Gifted Or Special In Some Way. We Have An Innate…",
    image: "/img/designer2.png",
    author: "Linda",
    avatar: "/img/avatar8.png",
    date: "July 10 , 2022",
  },
  {
    title: "This Free Course Can Teach You Music…",
    excerpt: "A Berlin-Based Music Software Company, Just Released A Free Interactive Music Course That Runs Right In Yo…",
    image: "/img/music3.png",
    author: "Patricia",
    avatar: "/img/avatar8.png",
    date: "July 09 , 2022",
  },
];

export function NewPosts() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-10">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-4 w-1 rounded-sm bg-red-500" />
          <h2 className="text-lg font-bold text-neutral-900">New Posts</h2>
        </div>
        <button className="flex items-center gap-1 rounded-full border border-neutral-200 bg-white px-4 py-1.5 text-xs font-medium text-neutral-700 hover:bg-neutral-50">
          Show All <ChevronRight className="h-3 w-3" />
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {posts.map((p) => (
          <NewPostCard key={p.title} {...p} />
        ))}
      </div>
    </section>
  );
}