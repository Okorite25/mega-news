"use client"
import { useRef } from "react"
import Link from "next/link"
import { ChevronRight, ChevronLeft } from "lucide-react"

const categories = [
  { name: "Food", image: "/img/food.png" },
  { name: "Animal", image: "/img/animal.png" },
  { name: "Car", image: "/img/cars.png" },
  { name: "Sport", image: "/img/sports.png" },
  { name: "Music", image: "/img/music.png" },
  { name: "Technology", image: "/img/technology.png" },
  { name: "Abstract", image: "/img/abstract.png" },
  { name: "Travel", image: "/img/travel.png" },
]

export function CategoryScroller() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scrollRight = () => {
    if (scrollRef.current) scrollRef.current.scrollLeft += 300
  }

  const scrollLeft = () => {
    if (scrollRef.current) scrollRef.current.scrollLeft -= 300
  }

  return (
    <div className="mx-auto max-w-7xl px-3 sm:px-6 pb-5">
      <div className="flex items-center gap-2 sm:gap-3 rounded-2xl bg-neutral-100 p-2 sm:p-3">
        <button
          onClick={scrollLeft}
          className="flex h-9 w-9 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm hover:bg-neutral-50"
        >
          <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5 text-neutral-700" />
        </button>
        <div ref={scrollRef} className="flex flex-1 gap-2 sm:gap-3 overflow-x-auto scrollbar-hide">
          {categories.map((c) => (
            <Link
              key={c.name}
              href={`/category/${c.name.toLowerCase()}`}
              className="relative flex h-10 sm:h-12 min-w-[90px] sm:min-w-[140px] flex-1 items-center justify-center overflow-hidden rounded-xl text-xs sm:text-sm font-semibold text-white shadow-sm transition hover:scale-[1.02]"
              style={{
                backgroundImage: `url(${c.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <span className="pointer-events-none absolute inset-0 bg-black/20" />
              <span className="pointer-events-none relative">#{c.name}</span>
            </Link>
          ))}
        </div>
        <button
          onClick={scrollRight}
          className="flex h-9 w-9 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm hover:bg-neutral-50"
        >
          <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 text-neutral-700" />
        </button>
      </div>
    </div>
  )
}