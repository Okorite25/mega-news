import Link from "next/link";
import { use } from "react";
import { Bookmark, Star, Users, FileText, ChevronRight } from "lucide-react";

const posts = [
  {
    img: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=600&h=400&fit=crop",
    title: "Opening Day Of Boating Season, Seattle WA",
    excerpt: "Of Course The Puget Sound Is Very Watery, And Where There Is Water, There Are Boats. Today Is...",
    author: "James", avatar: "https://i.pravatar.cc/40?img=12", date: "August 19, 2022",
  },
  {
    img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=400&fit=crop",
    title: "How To Choose The Right Laptop For...",
    excerpt: "Choosing The Right Laptop For Programming Can Be A Tough Process. It's Easy To Get Confused...",
    author: "Louis Hoebregts", avatar: "https://i.pravatar.cc/40?img=11", date: "July 25, 2022",
  },
  {
    img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&h=400&fit=crop",
    title: "How We Built The First Real Self-Driving Car",
    excerpt: "Electric Self-Driving Cars Will Save Millions Of Lives And Significantly Accelerate The World's...",
    author: "Mary", avatar: "https://i.pravatar.cc/40?img=47", date: "July 14, 2022",
  },
  {
    img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&h=400&fit=crop",
    title: "How To Choose The Right Laptop For...",
    excerpt: "Choosing The Right Laptop For Programming Can Be A Tough Process. It's Easy To Get Confused...",
    author: "Robert", avatar: "https://i.pravatar.cc/40?img=33", date: "July 14, 2022",
  },
  {
    img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop",
    title: "How To Persuade Your Parents To Buy Fast...",
    excerpt: "Parents Often Don't Want To Buy Fast Food. They May Be Worried That It's Too Expensive, Unhealth...",
    author: "Jon Kantner", avatar: "https://i.pravatar.cc/40?img=15", date: "May 10, 2022",
  },
  {
    img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=400&fit=crop",
    title: "How To Build A Self-Driving Car In One Month",
    excerpt: "Can I Learn The Necessary Computer Science To Build The Software Part Of A Self-Driving Car In...",
    author: "Mary", avatar: "https://i.pravatar.cc/40?img=47", date: "July 14, 2022",
  },
  {
    img: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=600&h=400&fit=crop",
    title: "Self-Improvement Has Become An Extreme...",
    excerpt: "What We're Told We Must Do Each Day To Develop And Be Successful Has Gone Out Of Control. We...",
    author: "James", avatar: "https://i.pravatar.cc/40?img=12", date: "July 14, 2022",
  },
  {
    img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&h=400&fit=crop",
    title: "Why Buying A New Car Makes More Sense...",
    excerpt: "Many Experts Will Tell You Buying Cars Used Is Best For Your Long-Term Financial Health. Here's...",
    author: "Mary", avatar: "https://i.pravatar.cc/40?img=47", date: "July 14, 2022",
  },
  {
    img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=400&fit=crop",
    title: "10 Cooking Lessons To Use In Everyday Life",
    excerpt: "I Recently Stumbled Upon This Quote By Paul Theroux: 'Cooking Requires Confident Guesswork...",
    author: "Jon Kantner", avatar: "https://i.pravatar.cc/40?img=15", date: "July 14, 2022",
  },
  {
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop",
    title: "Typography Can Make Or Break Your Design...",
    excerpt: "One Of The Most Important Skills You Can Learn As A Designer Is How To Choose Type. This Is...",
    author: "Robert", avatar: "https://i.pravatar.cc/40?img=33", date: "July 14, 2022",
  },
  {
    img: "https://images.unsplash.com/photo-1530549387789-4c1017266635?w=600&h=400&fit=crop",
    title: "House Boating On Lake Shasta",
    excerpt: "The Best Way To Spend A Long 4th Of July Weekend. Wake Boarding, Swimming, Barbecues...",
    author: "James", avatar: "https://i.pravatar.cc/40?img=12", date: "July 14, 2022",
  },
  {
    img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600&h=400&fit=crop",
    title: "Lasagna Is But A Pasta Cake",
    excerpt: "Re-Envision The Description Of A Common Food From A Different Perspective — It Is... Pasta Cake...",
    author: "Jon Kantner", avatar: "https://i.pravatar.cc/40?img=15", date: "July 14, 2022",
  },
];

export default function WriterPage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = use(params);
  const display = name.replace(/-/g, " ").replace(/\b\w/g, (c: string) => c.toUpperCase());

  return (
    <div className="min-h-screen bg-neutral-50">
      <main className="mx-auto max-w-7xl px-6 py-6">
        <div className="mb-4 flex items-center gap-2 text-xs text-neutral-500">
          <Link href="/" className="hover:text-neutral-900">Home</Link>
          <span>›</span>
          <span className="text-neutral-700">Writer</span>
        </div>

        {/* Banner */}
        <div className="overflow-hidden rounded-xl">
            <img src="/img/gradientbg.png"alt="Writer Banner"className="h-[160px] w-full object-cover"/>
        </div>

        {/* Profile bar */}
        <div className="mt-4 flex flex-wrap items-center gap-4 rounded-xl bg-neutral-100 p-3">
          <img
            src="https://i.pravatar.cc/100?img=11"
            alt={display}
            className="-mt-10 h-14 w-14 rounded-md border-4 border-white shadow"
          />
          <div className="text-sm font-semibold text-neutral-900">{display}</div>
          <div className="ml-auto flex flex-wrap items-center gap-6 text-xs text-neutral-700">
            <span className="inline-flex items-center gap-1"><Star className="h-3 w-3" /> Rate : 4.2</span>
            <span className="inline-flex items-center gap-1"><Users className="h-3 w-3" /> Follower : 1.2 K</span>
            <span className="inline-flex items-center gap-1"><FileText className="h-3 w-3" /> Post : 29</span>
          </div>
          <button className="rounded-md bg-red-500 px-4 py-2 text-xs font-semibold text-white">+ Follow</button>
        </div>

        {/* Latest Posts */}
        <div className="mt-8">
          <div className="mb-4 flex items-center gap-2">
            <span className="h-3 w-1 rounded-sm bg-red-500" />
            <h3 className="text-sm font-semibold text-neutral-900">Latest Posts</h3>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {posts.map((p, i) => (
              <Link
                href={`/post/${p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40)}`}
                key={i}
                className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm"
              >
                <img src={p.img} alt={p.title} className="h-40 w-full object-cover" />
                <div className="flex flex-1 flex-col p-3">
                  <h4 className="text-sm font-semibold text-neutral-900">{p.title}</h4>
                  <p className="mt-1 line-clamp-2 text-xs text-neutral-600">{p.excerpt}</p>
                  <div className="mt-auto flex items-center justify-between border-t pt-3">
                    <div className="flex items-center gap-2">
                      <img src={p.avatar} alt={p.author} className="h-7 w-7 rounded-md" />
                      <div>
                        <div className="text-xs font-semibold text-neutral-900">{p.author}</div>
                        <div className="text-[10px] text-neutral-500">{p.date}</div>
                      </div>
                    </div>
                    <Bookmark className="h-4 w-4 text-neutral-400" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-6 flex items-center gap-2">
            {["1", "2", "3", "...", "9"].map((n) => (
              <button key={n} className={`h-8 w-8 rounded-md text-xs ${n === "1" ? "bg-red-500 text-white" : "bg-neutral-100 text-neutral-700"}`}>
                {n}
              </button>
            ))}
            <button className="inline-flex items-center gap-1 rounded-md bg-neutral-100 px-3 py-1.5 text-xs text-neutral-700">
              Next <ChevronRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}