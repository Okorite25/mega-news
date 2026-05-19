import Link from "next/link";
import { use } from "react";
import { Bookmark, ChevronRight, LayoutGrid, List } from "lucide-react";

const tabs = ["New", "Trendy", "Popular", "Top"];

const posts = [
  { img: "/img/boating.png", title: "Opening Day Of Boating Season, Seattle WA", excerpt: "Of Course The Puget Sound Is Very Watery, And Where There Is Water, There Are Boats. Today Is...", author: "James", avatar: "/img/avatar1.png", date: "August 19, 2022" },
  { img: "/img/laptop2.png", title: "How To Choose The Right Laptop For...", excerpt: "Choosing The Right Laptop For Programming Can Be A Tough Process. It's Easy To Get Confused...", author: "Louis Hoebregts", avatar: "/img/avatar2.png", date: "July 25, 2022" },
  { img: "/img/carrr.png", title: "How We Built The First Real Self-Driving Car", excerpt: "Electric Self-Driving Cars Will Save Millions Of Lives And Significantly Accelerate The World's...", author: "Mary", avatar: "/img/avatar3.png", date: "July 14, 2022" },
  { img: "/img/laptop1.png", title: "How To Choose The Right Laptop For...", excerpt: "Choosing The Right Laptop For Programming Can Be A Tough Process. It's Easy To Get Confused...", author: "Robert", avatar: "/img/avatar4.png", date: "July 14, 2022" },
  { img: "/img/shawarma.png", title: "How To Persuade Your Parents To Buy Fast...", excerpt: "Parents Often Don't Want To Buy Fast Food. They May Be Worried That It's Too Expensive, Unhealth...", author: "Jon Kantner", avatar: "/img/avatar5.png", date: "May 10, 2022" },
  { img: "/img/cars.png", title: "How To Build A Self-Driving Car In One Month", excerpt: "Can I Learn The Necessary Computer Science To Build The Software Part Of A Self-Driving Car In...", author: "Mary", avatar: "/img/avatar6.png", date: "July 14, 2022" },
  { img: "/img/selfI.png", title: "Self-Improvement Has Become An Extreme...", excerpt: "What We're Told We Must Do Each Day To Develop And Be Successful Has Gone Out Of Control. We...", author: "James", avatar: "/img/avatar7.png", date: "July 14, 2022" },
  { img: "/img/redcar2.png", title: "Why Buying A New Car Makes More Sense...", excerpt: "Many Experts Will Tell You Buying Cars Used Is Best For Your Long-Term Financial Health. Here's...", author: "Mary", avatar: "/img/avatar8.png", date: "July 14, 2022" },
  { img: "/img/cookinglesson1.png", title: "10 Cooking Lessons To Use In Everyday Life", excerpt: "I Recently Stumbled Upon This Quote By Paul Theroux: 'Cooking Requires Confident Guesswork...", author: "Jon Kantner", avatar: "/img/avatar9.png", date: "July 14, 2022" },
  { img: "/img/typo1.png", title: "Typography Can Make Or Break Your Design...", excerpt: "One Of The Most Important Skills You Can Learn As A Designer Is How To Choose Type. This Is...", author: "Robert", avatar: "/img/avatar10.png", date: "July 14, 2022" },
  { img: "/img/boat2.png", title: "House Boating On Lake Shasta", excerpt: "The Best Way To Spend A Long 4th Of July Weekend. Wake Boarding, Swimming, Barbecues...", author: "James", avatar: "/img/avatar11.png", date: "July 14, 2022" },
  { img: "/img/noodles1.png", title: "Lasagna Is But A Pasta Cake", excerpt: "Re-Envision The Description Of A Common Food From A Different Perspective — It Is... Pasta Cake...", author: "Jon Kantner", avatar: "/img/avatar12.png", date: "July 14, 2022" },
];

export default function CategoryPage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = use(params);
  const display = name.charAt(0).toUpperCase() + name.slice(1);

  return (
    <div className="min-h-screen bg-neutral-50">
      <main className="mx-auto max-w-7xl px-6 py-6">
        <div className="mb-4 flex items-center gap-2 text-xs text-neutral-500">
          <Link href="/" className="hover:text-neutral-900">Home</Link>
          <span>›</span>
          <span className="text-red-500">{display}</span>
        </div>

        {/* Tab bar */}
        <div className="flex items-center gap-2 rounded-xl bg-neutral-100 p-3">
          <div className="flex flex-1 items-center gap-5 px-3 text-sm">
            {tabs.map((t, i) => (
              <button key={t} className={`pb-1 ${i === 0 ? "border-b-2 border-red-500 font-semibold text-red-500" : "text-neutral-700"}`}>
                {t}
              </button>
            ))}
          </div>
          <button className="flex h-8 w-8 items-center justify-center rounded-md bg-white">
            <List className="h-4 w-4 text-neutral-700" />
          </button>
          <button className="flex h-8 w-8 items-center justify-center rounded-md bg-white">
            <LayoutGrid className="h-4 w-4 text-neutral-700" />
          </button>
        </div>

        {/* Title */}
        <div className="mt-6 mb-4 flex items-center gap-2">
          <span className="h-3 w-1 rounded-sm bg-red-500" />
          <h3 className="text-sm font-semibold text-neutral-900">Category : {display}</h3>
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
                <div className="mt-auto flex items-center bg-neutral-200 justify-between border-t pt-3">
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
      </main>
    </div>
  );
}