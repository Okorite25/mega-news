type VideoSideCardProps = {
  title: string;
  excerpt: string;
  image: string;
  thumb: string;
};

export function VideoSideCard({ title, excerpt, image, thumb }: VideoSideCardProps) {
  return (
    <article className="flex flex-1 gap-2 sm:gap-3 overflow-hidden rounded-2xl bg-white p-2 sm:p-3 shadow-sm ring-1 ring-neutral-100">
      <div className="w-20 sm:w-32 `flex-shrink-0` overflow-hidden rounded-xl">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>
      <div className="min-w-0 flex-1 flex flex-col justify-center">
        <h3 className="line-clamp-1 text-xs sm:text-sm font-bold text-neutral-900">{title}</h3>
        <p className="mt-1 line-clamp-2 sm:line-clamp-3 text-[10px] sm:text-[11px] text-neutral-500">{excerpt}</p>
      </div>
      <div className="w-20 sm:w-32 `flex-shrink-0` overflow-hidden rounded-xl">
        <img src={thumb} alt="" className="h-full w-full object-cover" />
      </div>
    </article>
  );
}