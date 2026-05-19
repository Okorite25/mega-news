import Link from "next/link";
import { Bookmark } from "lucide-react";

type NewPostCardProps = {
  title: string;
  excerpt: string;
  image: string;
  author: string;
  avatar: string;
  date: string;
};

export function NewPostCard({ title, excerpt, image, author, avatar, date }: NewPostCardProps) {
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40);

  return (
    <Link href={`/post/${slug}`}>
      <article className="flex gap-3 sm:gap-4 overflow-hidden rounded-2xl bg-white p-2 sm:p-3 shadow-sm ring-1 ring-neutral-100">
        <div className="h-24 w-24 sm:h-32 sm:w-40 `flex-shrink-0` overflow-hidden rounded-xl">
          <img src={image} alt={title} className="h-full w-full object-cover" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <h3 className="line-clamp-2 text-xs sm:text-sm font-bold text-neutral-900">{title}</h3>
          <p className="mt-1 line-clamp-2 text-[11px] sm:text-xs text-neutral-500">{excerpt}</p>
          <div className="mt-auto flex items-center justify-between rounded-lg bg-neutral-200 p-1.5 sm:p-2">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <img src={avatar} alt={author} className="h-6 w-6 sm:h-7 sm:w-7 rounded-full object-cover" />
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