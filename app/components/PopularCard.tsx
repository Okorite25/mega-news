import Link from "next/link";
import { Bookmark } from "lucide-react";

type PopularCardProps = {
  title: string;
  excerpt: string;
  image: string;
  author: string;
  avatar: string;
  date: string;
};

export function PopularCard({ title, excerpt, image, author, avatar, date }: PopularCardProps) {
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40);

  return (
    <Link href={`/post/${slug}`}>
      <article className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-neutral-100">
        <div className="aspect-video sm:aspect-4/3 overflow-hidden">
          <img src={image} alt={title} className="h-full w-full object-cover" />
        </div>
        <div className="p-3 sm:p-4">
          <h3 className="line-clamp-2 text-xs sm:text-sm font-bold text-neutral-900">{title}</h3>
          <p className="mt-1 sm:mt-2 line-clamp-2 text-[11px] sm:text-xs text-neutral-700">{excerpt}</p>
          <div className="mt-3 sm:mt-4 flex items-center justify-between border-t border-neutral-100 pt-2 sm:pt-3">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <img src={avatar} alt={author} className="h-7 w-7 sm:h-8 sm:w-8 rounded-full object-cover" />
              <div>
                <div className="text-[11px] sm:text-xs font-semibold text-neutral-900">{author}</div>
                <div className="text-[9px] sm:text-[10px] text-neutral-500">{date}</div>
              </div>
            </div>
            <button aria-label="Bookmark" className="text-neutral-400 hover:text-neutral-600">
              <Bookmark className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>
          </div>
        </div>
      </article>
    </Link>
  );
}