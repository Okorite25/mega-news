import { Calendar, MessageSquare, Folder, Share2, Bookmark, MessageCircle, Reply, Smile, Bookmark as BookmarkIcon, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { use } from "react";

const tags = ["Montenegro", "Visit Croatia", "Luxury Travel", "Travel Log", "Paradise Island", "Travel Info"];

const topPosts = [
  "https://images.unsplash.com/photo-1517433367423-c7e5b0f35086?w=200&h=200&fit=crop",
  "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=200&h=200&fit=crop",
  "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=200&h=200&fit=crop",
  "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&h=200&fit=crop",
  "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=200&h=200&fit=crop",
];

const related = [
  { img: "https://images.unsplash.com/photo-1502933691298-84fc14542831?w=600&h=400&fit=crop", title: "House Boating On Lake Shasta", excerpt: "The Best Way To Spend A Long 4th Of July Weekend. Wake Boarding, Swimming, Barbecues...", author: "James", avatar: "https://i.pravatar.cc/40?img=12" },
  { img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=400&fit=crop", title: "How To Choose The Right Laptop For...", excerpt: "Choosing The Right Laptop For Programming Can Be A Tough Process. It's Easy To Get Confused...", author: "Robert", avatar: "https://i.pravatar.cc/40?img=33" },
  { img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=400&fit=crop", title: "Why Buying A New Car Makes More Sense...", excerpt: "Many Experts Will Tell You Buying Cars Used Is Best For Your Long-Term Financial Health. Here's...", author: "Mary", avatar: "https://i.pravatar.cc/40?img=47" },
  { img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=600&h=400&fit=crop", title: "Lasagna Is But A Pasta Cake", excerpt: "Re-Envision The Description Of A Common Food From A Different Perspective — It Is... Pasta Cake...", author: "Jon Kantner", avatar: "https://i.pravatar.cc/40?img=15" },
];

const comments = [
  {
    name: "Jon Kantner", avatar: "https://i.pravatar.cc/40?img=15", date: "2022 04 July",
    body: "When You Are Ready To Indulge Your Sense Of Excitement, Check Out The Range Of Water-Sports Opportunities At The Resort's On-Site Water-Sports Center.",
    replies: [
      { name: "Cassie Evans", avatar: "https://i.pravatar.cc/40?img=45", date: "2022 04 July", body: "A River Or A Lake Island May Be Called An Eyot Or Ait, And A Small Island Off The Coast May Be Called A Holm." },
      { name: "Behzad Pashaei", avatar: "https://i.pravatar.cc/40?img=8", date: "2022 04 July", body: "Oceanic Islands Are Often Considered To Be Islands That Do Not Sit On Continental Shelves." },
    ],
  },
  { name: "Patricia", avatar: "https://i.pravatar.cc/40?img=49", date: "2022 04 July", body: "An Island (Or Isle) Is An Isolated Piece Of Habitat That Is Surrounded By A Dramatically Different Habitat, Such As Water.", replies: [] },
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-center gap-2">
      <span className="h-3 w-1 rounded-sm bg-red-500" />
      <h3 className="text-sm font-semibold text-neutral-900">{children}</h3>
    </div>
  );
}

export default function PostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = use(params);

  return (
    <div>
      <main className="mx-auto `max-w-screen-xl` px-6 py-6 bg-white">
        {/* Breadcrumb */}
        <div className="mb-4 flex items-center gap-2 text-xs text-neutral-500">
          <Link href="/" className="hover:text-neutral-900">Home</Link>
          <span>›</span>
          <a href="#" className="hover:text-neutral-900">Featured</a>
          <span>›</span>
          <span className="text-neutral-700">How To Spend The Perfect Day On Croatia's Most Magical Island</span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
          {/* Article */}
          <article>
            <div className="rounded-2xl bg-neutral-100/70 p-6">
              <h1 className="mb-5 text-2xl font-bold text-neutral-900 md:text-[28px]">
                How to Spend the Perfect Day on Croatia's Most Magical Island
              </h1>
              <img src="/img/boat2.png" alt="Kayaking" className="mb-4 h-[420px] w-full rounded-xl object-cover" />
              <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-neutral-600">
                <span className="inline-flex items-center gap-2"><Calendar className="h-4 w-4" /> July 14, 2022</span>
                <span className="inline-flex items-center gap-2"><MessageSquare className="h-4 w-4" /> Comments : 35</span>
                <span className="inline-flex items-center gap-2"><Folder className="h-4 w-4" /> Category : Sport</span>
              </div>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-7 text-neutral-700">
              <p className="font-semibold text-neutral-900">Don't Wait. The Purpose Of Our Lives Is To Be Happy! ({slug})</p>
              <p>upon arrival, your senses will be rewarded with the pleasant scent of lemongrass oil used to clean the natural wood found throughout the room, creating a relaxing atmosphere within the space.</p>
              <p>a wonderful serenity has taken possession of my entire soul, like these sweet mornings of spring which i enjoy with my whole heart.</p>
              <img src="https://images.unsplash.com/photo-1530549387789-4c1017266635?w=1200&h=500&fit=crop" alt="Surfboards" className="my-6 h-[360px] w-full rounded-xl object-cover" />
              <p className="font-semibold text-neutral-900">Not How Long, But How Well You Have Lived Is The Main Thing.</p>
              <p>when you are ready to indulge your sense of excitement, check out the range of water-sports opportunities at the resort's on-site water-sports center.</p>
            </div>

            {/* Comments */}
            <div className="mt-10">
              <SectionTitle>Comments</SectionTitle>
              <div className="space-y-4">
                {comments.map((c) => (
                  <div key={c.name} className="rounded-xl bg-neutral-100/70 p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <img src={c.avatar} alt={c.name} className="h-10 w-10 rounded-md" />
                        <div>
                          <div className="text-sm font-semibold text-neutral-900">{c.name}</div>
                          <div className="text-xs text-neutral-500">📅 {c.date}</div>
                        </div>
                      </div>
                      <button className="inline-flex items-center gap-1 rounded-md border border-neutral-200 bg-white px-3 py-1 text-xs text-neutral-700 hover:bg-neutral-50">
                        <Reply className="h-3 w-3" /> Reply
                      </button>
                    </div>
                    <p className="mt-3 text-xs leading-6 text-neutral-600">{c.body}</p>
                    {c.replies.length > 0 && (
                      <div className="ml-10 mt-4 space-y-3">
                        {c.replies.map((r) => (
                          <div key={r.name} className="rounded-xl bg-white p-4">
                            <div className="flex items-center gap-3">
                              <img src={r.avatar} alt={r.name} className="h-9 w-9 rounded-md" />
                              <div>
                                <div className="text-sm font-semibold text-neutral-900">{r.name}</div>
                                <div className="text-xs text-neutral-500">📅 {r.date}</div>
                              </div>
                            </div>
                            <p className="mt-2 text-xs leading-6 text-neutral-600">{r.body}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Add a comment */}
            <div className="mt-10">
              <SectionTitle>Add A Comment</SectionTitle>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-3">
                  {["Name", "Website", "Email"].map((label) => (
                    <div key={label}>
                      <label className="text-xs text-neutral-600">{label}</label>
                      <input type="text" className="mt-1 h-10 w-full rounded-md bg-neutral-100 px-3 text-sm focus:outline-none" />
                    </div>
                  ))}
                </div>
                <div>
                  <label className="text-xs text-neutral-600">Comment</label>
                  <textarea placeholder="Write your comment..." className="mt-1 h-[170px] w-full resize-none rounded-md bg-neutral-100 p-3 text-sm focus:outline-none" />
                </div>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-3 rounded-md bg-neutral-100 p-3">
                <span className="text-xs text-neutral-600">Rate The Usefulness Of The Article</span>
                <div className="ml-auto flex items-center gap-2">
                  {["😡", "😕", "😐", "🙂", "😍"].map((e) => (
                    <button key={e} className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-sm shadow-sm">{e}</button>
                  ))}
                  <button className="ml-2 inline-flex items-center gap-2 rounded-md bg-emerald-500 px-4 py-2 text-xs font-semibold text-white"><Smile className="h-4 w-4" /> Good</button>
                  <button className="inline-flex items-center gap-2 rounded-md bg-red-500 px-4 py-2 text-xs font-semibold text-white"><MessageCircle className="h-4 w-4" /> Send Comment</button>
                </div>
              </div>
            </div>

            {/* Related posts */}
            <div className="mt-10 ">
              <div className="mb-4 flex items-center justify-between">
                <SectionTitle>Related Posts</SectionTitle>
                <div className="flex gap-2">
                  <button className="flex h-8 w-8 items-center justify-center rounded-md border border-neutral-200 bg-white"><ChevronLeft className="h-4 w-4" /></button>
                  <button className="flex h-8 w-8 items-center justify-center rounded-md border border-neutral-200 bg-white"><ChevronRight className="h-4 w-4" /></button>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4  sm:grid-cols-2 lg:grid-cols-4">
                {related.map((p) => (
                  <div key={p.title} className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm">
                  <img src={p.img} alt={p.title} className="h-40 w-full object-cover" />
                  <div className="flex flex-1 flex-col p-3">
                    <h4 className="text-sm font-semibold text-neutral-900">{p.title}</h4>
                    <p className="mt-1 line-clamp-2 text-xs text-neutral-600">{p.excerpt}</p>
                    <div className="mt-auto flex items-center justify-between border-t pt-3">
                      <div className="flex items-center gap-2">
                        <img src={p.avatar} alt={p.author} className="h-7 w-7 rounded-full object-cover" />
                        <div>
                          <div className="text-xs font-semibold text-neutral-900">{p.author}</div>
                          <div className="text-[10px] text-neutral-500">July 14, 2022</div>
                        </div>
                      </div>
                      <Bookmark className="h-4 w-4 text-neutral-400" />
                    </div>
                  </div>
                </div>
                ))}
              </div>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="space-y-5">
            <div className="flex items-center gap-2">
              {["Share", "Marking", "Comment"].map((b) => (
                <button key={b} className="flex flex-1 items-center justify-center gap-2 rounded-md bg-neutral-100 px-3 py-2 text-xs text-neutral-700">
                  {b === "Share" && <Share2 className="h-3 w-3" />}
                  {b === "Marking" && <BookmarkIcon className="h-3 w-3" />}
                  {b === "Comment" && <MessageCircle className="h-3 w-3" />}
                  {b}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 rounded-xl bg-neutral-100 p-3">
              <img src="https://i.pravatar.cc/80?img=11" alt="Louis" className="h-12 w-12 rounded-md" />
              <div className="flex-1">
                <Link href="/writer/louis-hoebregts" className="text-sm font-semibold text-neutral-900 hover:underline">Louis Hoebregts</Link>
                <button className="mt-1 inline-flex items-center gap-1 rounded-md bg-red-500 px-3 py-1 text-xs font-semibold text-white">+ Follow</button>
              </div>
              <span className="text-xs text-neutral-500">27 post</span>
            </div>

            <div className="rounded-xl bg-white p-4 shadow-sm">
              <SectionTitle>Tags</SectionTitle>
              <div className="flex flex-wrap gap-2">
                {tags.map((t) => (
                  <span key={t} className="rounded-md bg-neutral-100 px-2 py-1 text-[11px] text-neutral-700">{t}</span>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-white p-4 shadow-sm">
              <SectionTitle>Top Post</SectionTitle>
              <ul className="space-y-3">
                {topPosts.map((src, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <img src={src} alt="" className="h-12 w-12 rounded-md object-cover" />
                    <div>
                      <div className="text-xs font-semibold text-neutral-900">How To Spend The Perfect Day On Croatia's Most Magical Island</div>
                      <div className="text-[10px] text-neutral-500">Subhead</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex h-[120px] items-center justify-center rounded-xl bg-linear-to-br from-purple-700 to-fuchsia-600 text-white">
              <div className="text-center">
                <div className="text-sm font-semibold">Advertising</div>
                <div className="text-[10px] opacity-80">360 Px × 180px</div>
              </div>
            </div>
            <div className="flex h-[120px] items-center justify-center rounded-xl bg-linear-to-br from-teal-700 to-emerald-900 text-white">
              <div className="text-center">
                <div className="text-sm font-semibold">Advertising</div>
                <div className="text-[10px] opacity-80">360 Px × 180px</div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}