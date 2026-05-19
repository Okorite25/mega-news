import Link from "next/link";
import { Bookmark } from "lucide-react";

type Post = {
  img: string;
  title: string;
  excerpt: string;
  author: string;
  avatar: string;
  date: string;
};

export function PostCard({ post }: { post: Post }) {
  const slug = post.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40);

  return (
    <Link href={`/post/${slug}`} className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm">
      <img src={post.img} alt={post.title} className="h-36 sm:h-40 w-full object-cover" />
      <div className="flex flex-1 flex-col p-2 sm:p-3">
        <h4 className="text-xs sm:text-sm font-semibold text-neutral-900">{post.title}</h4>
        <p className="mt-1 line-clamp-2 text-[11px] sm:text-xs text-neutral-600">{post.excerpt}</p>
        <div className="mt-auto flex items-center justify-between border-t pt-2 sm:pt-3">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <img src={post.avatar} alt={post.author} className="h-6 w-6 sm:h-7 sm:w-7 rounded-full object-cover" />
            <div>
              <div className="text-[11px] sm:text-xs font-semibold text-neutral-900">{post.author}</div>
              <div className="text-[9px] sm:text-[10px] text-neutral-500">{post.date}</div>
            </div>
          </div>
          <Bookmark className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-neutral-400" />
        </div>
      </div>
    </Link>
  );
}