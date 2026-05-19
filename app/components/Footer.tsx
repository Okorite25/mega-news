import { Mail, Heart, X } from "lucide-react";

function SectionTitle({ children }: { children: React.ReactNode }) {
    return (
        <h3 className="mb-5 flex items-center gap-2 text-base font-bold text-neutral-900">
            <span className="h-4 w-1 rounded-sm bg-red-500" />
            {children}
        </h3>
    );
}

const categories = ["Culture", "Fashion", "Featured", "Food", "Healthy Living", "Technology"];

const comments = [
    { name: "Diepriye", text: "How Nice Does This Look 😍 I Feel It Should Be Delicious,…" },
    { name: "Damiete", text: "Take A Rest, I'll Be Cheer Up You Again In 2 Next Game Go G…" },
    { name: "Nengi", text: "You Were Stunning Today, Jan! 💖 Great Match 👍🏼👍🏼" },
    { name: "Inumvie", text: "It Was A Great Match Today Janzi! You Did Great 😘" },
];

const instagramImages = [
    "/img/carrr.png",
    "/img/happydog.png",
    "/img/technologia.png",
    "/img/food.png",
    "/img/musical.png",
    "/img/dances.png",
    "/img/happypuppy.png",
    "/img/technologyAbstract.png",
    "/img/sportss.png",
];

export function SiteFooter() {
    return (
        <footer className="mx-auto max-w-10xl bg-white">
            <div className="grid overflow-hidden lg:grid-cols-[1.1fr_0.9fr_1.4fr_1.1fr]">
                <div className="bg-gray-100 p-8">
                    <SectionTitle>Mega News</SectionTitle>
                    <p className="text-sm leading-relaxed text-neutral-600">
                        Stay informed with the latest stories shaping the world around us. From breaking headlines and cultural trends to technology, lifestyle, and insightful features, we bring you fresh perspectives that matter. Our goal is to deliver accurate, engaging, and thought-provoking content that keeps you connected, inspired, and always one step ahead of what's happening next.
                    </p>

                    <div className="mt-8">
                        <SectionTitle>Newsletters</SectionTitle>
                        <div className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 shadow-sm">
                            <input
                                type="email"
                                placeholder="Write Your Email .."
                                className="flex-1 bg-transparent text-sm placeholder:text-neutral-400 focus:outline-none"
                            />
                            <Mail className="h-4 w-4 text-neutral-500" />
                        </div>
                    </div>
                </div>

                <div className="bg-gray-100 p-8 rounded-r-4xl">
                    <SectionTitle>Categories</SectionTitle>
                    <ul className="space-y-3 text-sm text-neutral-700">
                        {categories.map((c) => (
                            <li key={c}>
                                <a href="#" className="hover:text-orange-500">{c}</a>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-8">
                        <SectionTitle>Social Network</SectionTitle>
                        <div className="flex gap-2">
                            <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-linear-to-r from-pink-500 to-rose-400 px-4 py-2.5 text-sm font-semibold text-white shadow-sm">
                                <Heart className="h-4 w-4" />
                                Instagram
                            </button>
                            <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500 text-white shadow-sm">
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-8">
                    <SectionTitle>New Comments</SectionTitle>
                    <ul className="space-y-4">
                        {comments.map((c) => (
                            <li key={c.name} className="rounded-xl bg-gray-100 p-4 shadow-sm">
                                <p className="text-sm font-semibold text-neutral-900">{c.name}</p>
                                <p className="mt-1 text-sm text-neutral-600">{c.text}</p>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="bg-white p-8">
                    <SectionTitle>Follow On Instagram</SectionTitle>
                    <div className="grid grid-cols-3 gap-2">
                        {instagramImages.map((src, i) => (
                            <a key={i} href="#" className="aspect-square overflow-hidden rounded-xl">
                                <img src={src} alt="" className="h-full w-full object-cover transition hover:scale-105" />
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            <div className="mt-2 flex items-center justify-between rounded-b-3xl bg-gray-100 px-8 py-5 text-xs text-neutral-500">
                <span>Privacy Policy | Terms &amp; Conditions</span>
                <span>All Copyright (C) 2022 Reserved</span>
            </div>
        </footer>
    );
}