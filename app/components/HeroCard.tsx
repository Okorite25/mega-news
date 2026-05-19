type HeroCardProps = {
  title: string;
  excerpt: string;
};

export function HeroCard({ title, excerpt }: HeroCardProps) {
  return (
    <div className="absolute inset-x-2 sm:inset-x-4 bottom-2 sm:bottom-4 rounded-2xl bg-white/50 p-3 sm:p-4 backdrop-blur">
      <h3 className="text-sm sm:text-base font-bold text-neutral-900">{title}</h3>
      <p className="mt-1 line-clamp-2 text-[11px] sm:text-xs text-neutral-900">{excerpt}</p>
    </div>
  );
}