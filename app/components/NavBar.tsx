"use client"
import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { ChevronDown, Search, MoreVertical, Bookmark, Menu, X } from "lucide-react"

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

const pages = [
  { name: "Profile Marked", href: "/profile/marked" },
  { name: "Send Post", href: "/profile/send-post" },
  { name: "Send Video", href: "/profile/send-video" },
  { name: "Posts", href: "/profile/posts" },
  { name: "About Us", href: "/about" },
  { name: "Contact Us", href: "/contact" },
  { name: "404", href: "/not-found" },
]

export function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [pagesOpen, setPagesOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileCatOpen, setMobileCatOpen] = useState(false)
  const [mobilePagesOpen, setMobilePagesOpen] = useState(false)

  const categoryRef = useRef<HTMLDivElement>(null)
  const pagesRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (categoryRef.current && !categoryRef.current.contains(event.target as Node)) {
        setDropdownOpen(false)
      }
      if (pagesRef.current && !pagesRef.current.contains(event.target as Node)) {
        setPagesOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <header className="w-full bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 sm:px-6 py-4">

        {/* Logo */}
        <a href="/" className="text-xl sm:text-2xl font-extrabold tracking-tight text-orange-500">
          MEGA<span className="text-orange-600">.news</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 text-sm font-medium text-neutral-800 md:flex">

          {/* Categories dropdown */}
          <div className="relative" ref={categoryRef}>
            <button
              onClick={() => { setDropdownOpen(!dropdownOpen); setPagesOpen(false) }}
              className="inline-flex items-center gap-1 hover:text-orange-500"
            >
              Categories <ChevronDown className="h-4 w-4" />
            </button>
            {dropdownOpen && (
              <div className="absolute left-0 top-8 z-50 w-48 rounded-xl bg-white shadow-lg border border-neutral-100 py-2">
                {categories.map((c) => (
                  <Link
                    key={c.name}
                    href={`/category/${c.name.toLowerCase()}`}
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 hover:text-orange-500"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Pages dropdown */}
          <div className="relative" ref={pagesRef}>
            <button
              onClick={() => { setPagesOpen(!pagesOpen); setDropdownOpen(false) }}
              className="inline-flex items-center gap-1 hover:text-orange-500"
            >
              Pages <ChevronDown className="h-4 w-4" />
            </button>
            {pagesOpen && (
              <div className="absolute left-0 top-8 z-50 w-48 rounded-xl bg-white shadow-lg border border-neutral-100 py-2">
                {pages.map((p) => (
                  <Link
                    key={p.name}
                    href={p.href}
                    onClick={() => setPagesOpen(false)}
                    className="flex items-center px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-50 hover:text-orange-500"
                  >
                    {p.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <a href="/contact" className="hover:text-orange-500">Contact Us</a>
          <a href="/about" className="hover:text-orange-500">About Us</a>
        </nav>

        {/* Desktop right side */}
        <div className="ml-auto flex items-center gap-2 sm:gap-4">
          <div className="hidden items-center gap-2 rounded-full bg-neutral-100 px-4 py-2 md:flex">
            <MoreVertical className="h-4 w-4 text-neutral-500" />
            <div className="h-4 w-px bg-neutral-300" />
            <input
              type="text"
              placeholder="Search Anything"
              className="w-40 lg:w-56 bg-transparent text-sm text-neutral-700 placeholder:text-neutral-400 focus:outline-none"
            />
            <button className="rounded-full p-1 hover:bg-neutral-200">
              <Search className="h-4 w-4 text-neutral-700" />
            </button>
          </div>

          <button className="flex items-center gap-2 rounded-full px-2 py-1 hover:bg-neutral-100">
            <img
              src="/img/prettylady.png"
              alt="User"
              className="h-8 w-8 rounded-full object-cover"
            />
            <span className="hidden text-sm font-medium text-neutral-800 sm:inline">Stephanie</span>
            <ChevronDown className="hidden sm:block h-4 w-4 text-neutral-600" />
          </button>

          <button className="hidden sm:flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 hover:bg-neutral-100">
            <Bookmark className="h-4 w-4 text-neutral-700" />
          </button>

          {/* Hamburger — mobile only */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex md:hidden h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 hover:bg-neutral-100"
          >
            {mobileOpen ? <X className="h-5 w-5 text-neutral-700" /> : <Menu className="h-5 w-5 text-neutral-700" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-neutral-100 bg-white px-4 pb-4">

          {/* Search */}
          <div className="mt-3 flex items-center gap-2 rounded-full bg-neutral-100 px-4 py-2">
            <input
              type="text"
              placeholder="Search Anything"
              className="flex-1 bg-transparent text-sm text-neutral-700 placeholder:text-neutral-400 focus:outline-none"
            />
            <button className="rounded-full p-1 hover:bg-neutral-200">
              <Search className="h-4 w-4 text-neutral-700" />
            </button>
          </div>

          {/* Nav links */}
          <nav className="mt-3 flex flex-col gap-1 text-sm font-medium text-neutral-800">

            {/* Categories */}
            <button
              onClick={() => setMobileCatOpen(!mobileCatOpen)}
              className="flex items-center justify-between rounded-lg px-3 py-2.5 hover:bg-neutral-50"
            >
              <span>Categories</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${mobileCatOpen ? "rotate-180" : ""}`} />
            </button>
            {mobileCatOpen && (
              <div className="ml-3 flex flex-col gap-1">
                {categories.map((c) => (
                  <Link
                    key={c.name}
                    href={`/category/${c.name.toLowerCase()}`}
                    onClick={() => { setMobileOpen(false); setMobileCatOpen(false) }}
                    className="rounded-lg px-3 py-2 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-orange-500"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            )}

            {/* Pages */}
            <button
              onClick={() => setMobilePagesOpen(!mobilePagesOpen)}
              className="flex items-center justify-between rounded-lg px-3 py-2.5 hover:bg-neutral-50"
            >
              <span>Pages</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${mobilePagesOpen ? "rotate-180" : ""}`} />
            </button>
            {mobilePagesOpen && (
              <div className="ml-3 flex flex-col gap-1">
                {pages.map((p) => (
                  <Link
                    key={p.name}
                    href={p.href}
                    onClick={() => { setMobileOpen(false); setMobilePagesOpen(false) }}
                    className="rounded-lg px-3 py-2 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-orange-500"
                  >
                    {p.name}
                  </Link>
                ))}
              </div>
            )}

            <a href="/contact" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2.5 hover:bg-neutral-50 hover:text-orange-500">
              Contact Us
            </a>
            <a href="/about" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2.5 hover:bg-neutral-50 hover:text-orange-500">
              About Us
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}