import Link from "next/link";
import { Bookmark } from "lucide-react";

type SectionCardProps = {
  title: string;
  excerpt: string;
  image: string;
  author: string;
  avatar: string;
  date: string;
  showBookmark?: boolean;
};

export function SectionCard({ title, excerpt, image, author, avatar, date, showBookmark = false }: SectionCardProps) {
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40);

  return (
    <Link href={`/post/${slug}`}>
      <article className="overflow-hidden rounded-2xl bg-white p-2 sm:p-3 shadow-sm ring-1 ring-neutral-100">
        <div className="aspect-video sm:aspect-4/3 overflow-hidden rounded-xl">
          <img src={image} alt={title} className="h-full w-full object-cover" />
        </div>
        <div className="px-1 py-2 sm:py-3">
          <h3 className="line-clamp-1 text-xs sm:text-sm font-bold text-neutral-900">{title}</h3>
          <p className="mt-1 sm:mt-2 line-clamp-2 text-[11px] sm:text-xs text-neutral-500">{excerpt}</p>
        </div>
        <div className="flex items-center justify-between rounded-xl bg-neutral-200 p-1.5 sm:p-2">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <img src={avatar} alt={author} className="h-7 w-7 sm:h-8 sm:w-8 rounded-full object-cover" />
            <div>
              <div className="text-[11px] sm:text-xs font-semibold text-neutral-900">{author}</div>
              <div className="text-[9px] sm:text-[10px] text-neutral-500">{date}</div>
            </div>
          </div>
          {showBookmark && (
            <button aria-label="Bookmark" className="text-neutral-400 hover:text-neutral-600">
              <Bookmark className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>
          )}
        </div>
      </article>
    </Link>
  );
}