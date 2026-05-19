import Link from "next/link";
import { Eye, Star, Pencil, Trash2 } from "lucide-react";

const months = ["March 2022","April 2022","May 2022","June 2022","July 2022","August 2022","September 2022","October 2022"];
const points = [40, 55, 50, 70, 60, 78, 72, 95];

const moods = [
  { m: "August 2022", emoji: "😡", color: "bg-red-100" },
  { m: "September 2022", emoji: "😐", color: "bg-orange-100" },
  { m: "October 2022", emoji: "🙂", color: "bg-green-100" },
  { m: "May 2022", emoji: "😀", color: "bg-emerald-100" },
  { m: "June 2022", emoji: "🙂", color: "bg-orange-100" },
  { m: "July 2022", emoji: "😐", color: "bg-yellow-100" },
  { m: "February 2022", emoji: "😀", color: "bg-yellow-100" },
  { m: "March 2022", emoji: "😐", color: "bg-orange-100" },
  { m: "April 2022", emoji: "🙂", color: "bg-yellow-100" },
];

const yourPosts = [
  { img: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=400&h=300&fit=crop", title: "Opening Day Of Boating Season, Seattle WA" },
  { img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop", title: "How To Choose The Right Laptop For..." },
  { img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=300&fit=crop", title: "How We Built The First Real Self-Driving Car" },
  { img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop", title: "How To Choose The Right Laptop For..." },
];

const tabs = ["Marked", "Send Post", "Posts"];

export default function ProfilePostsPage() {
  const w = 700, h = 200, pad = 30;
  const max = Math.max(...points);
  const stepX = (w - pad * 2) / (points.length - 1);
  const path = points.map((p, i) => {
    const x = pad + i * stepX;
    const y = h - pad - (p / max) * (h - pad * 2);
    return `${i === 0 ? "M" : "L"}${x},${y}`;
  }).join(" ");

  return (
    <div className="min-h-screen bg-neutral-50">
      <main className="mx-auto max-w-7xl px-6 py-6">

        {/* Breadcrumb */}
        <div className="mb-4 flex items-center gap-2 text-xs text-neutral-500">
          <Link href="/" className="hover:text-neutral-900">Home</Link>
          <span>›</span>
          <span className="text-neutral-700">Profile Posts</span>
        </div>

        {/* Profile bar */}
        <div className="mt-4 flex flex-wrap items-center gap-4 rounded-xl bg-neutral-100 p-3">
          <img
            src="https://i.pravatar.cc/100?img=11"
            alt="Louis Hoebregts"
            className="-mt-10 h-14 w-14 rounded-md border-4 border-white shadow"
          />
          <div className="text-sm font-semibold text-neutral-900">Louis Hoebregts</div>
          <div className="mx-auto flex items-center gap-8 text-xs text-neutral-700">
            {tabs.map((t) => (
              <button key={t} className={`relative pb-1 ${t === "Posts" ? "font-semibold text-neutral-900" : "text-neutral-500"}`}>
                {t}
                {t === "Posts" && (
                  <span className="absolute -bottom-0.5 left-0 h-0.5 w-full rounded bg-red-500" />
                )}
              </button>
            ))}
          </div>
          <button className="inline-flex items-center gap-1 rounded-md bg-red-500 px-4 py-2 text-xs font-semibold text-white">
            Edit Profile
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-[2fr_1fr]">
          {/* View Posts chart */}
          <div className="rounded-xl border bg-white p-4">
            <div className="text-black mb-3 flex items-center gap-2 text-sm font-semibold">
              <span className="h-3 w-1 rounded bg-red-500" /> View Posts
            </div>
            <svg viewBox={`0 0 ${w} ${h}`} className="w-full">
              {months.map((_, i) => (
                <rect key={i} x={pad + i * stepX - 18} y={pad} width="36" height={h - pad * 2} rx="6" fill="#f5f5f5" />
              ))}
              <path d={path} stroke="#f59e0b" strokeWidth="2.5" fill="none" />
              {points.map((p, i) => {
                const x = pad + i * stepX;
                const y = h - pad - (p / max) * (h - pad * 2);
                return <circle key={i} cx={x} cy={y} r="4" fill="#f59e0b" />;
              })}
              <text x={w - pad} y={pad - 8} textAnchor="end" fontSize="10" fill="#737373">95 K</text>
              {months.map((m, i) => (
                <text key={m} x={pad + i * stepX} y={h - 8} textAnchor="middle" fontSize="9" fill="#737373">{m}</text>
              ))}
            </svg>
          </div>

          {/* Satisfaction */}
          <div className="rounded-xl border bg-white p-4">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-black">
              <span className="h-3 w-1 rounded bg-red-500" /> Satisfaction Of Posts
            </div>
            <div className="grid grid-cols-3 gap-2">
              {moods.map((mo) => (
                <div key={mo.m} className="rounded-lg bg-neutral-50 p-2 text-center">
                  <div className="text-[10px] text-neutral-600">{mo.m}</div>
                  <div className={`mx-auto my-1 grid h-9 w-9 place-items-center rounded-full ${mo.color} text-lg`}>{mo.emoji}</div>
                  <div className="text-[10px] text-neutral-600">20 Points</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Your Posts */}
        <div className="mt-6">
          <div className="mb-3 flex items-center gap-2 text-sm text-black font-semibold">
            <span className="h-3 w-1 rounded bg-red-500" /> Your Posts
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {yourPosts.map((p, i) => (
              <div key={i} className="overflow-hidden rounded-xl bg-white shadow-sm">
                <img src={p.img} alt={p.title} className="h-40 w-full object-cover" />
                <div className="p-3">
                  <h4 className="text-xs font-semibold text-neutral-900">{p.title}</h4>
                  <div className="mt-3 flex items-center justify-between border-t pt-3 text-xs text-neutral-500">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1"><Eye className="h-3 w-3" /> 19k</span>
                      <span className="inline-flex items-center gap-1"><Star className="h-3 w-3" /> 4.5</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Link href="/profile/edit" className="rounded p-1 hover:bg-neutral-100"><Pencil className="h-3 w-3" /></Link>
                      <button className="rounded p-1 hover:bg-neutral-100"><Trash2 className="h-3 w-3" /></button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}