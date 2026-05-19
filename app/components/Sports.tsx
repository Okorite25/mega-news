import Link from "next/link"

const weeks = [
  [{ d: 26, mute: true }, { d: 27, mute: true }, { d: 28, badge: "/img/01.png" }, { d: 29, mute: true }, { d: 30, mute: true }, { d: 31, mute: true }, { d: 1, mute: true }],
  [{ d: 2, badge: "/img/i2.png" }, { d: 3 }, { d: 4 }, { d: 5 }, { d: 6 }, { d: 7 }, { d: 8 }],
  [{ d: 9 }, { d: 10 }, { d: 11 }, { d: 12 }, { d: 13 }, { d: 14, badge: "/img/05.png" }, { d: 15 }],
  [{ d: 16 }, { d: 17 }, { d: 18, badge: "/img/04.png" }, { d: 19 }, { d: 20 }, { d: 21 }, { d: 22 }],
  [{ d: 23 }, { d: 24 }, { d: 25 }, { d: 26 }, { d: 27 }, { d: 28 }, { d: 29 }],
  [{ d: 30 }, { d: 31, badge: "/img/i8.png" }, { d: 1, mute: true }, { d: 2, mute: true }, { d: 3, mute: true }, { d: 4, badge: "/img/i7.png" }, { d: 5, mute: true }],
];

const dayLabels = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const standings = [
  { pos: 1, club: "Manchester City", logo: "/img/i8.png", gp: 38, w: 29, d: 6, l: 3, f: 99, a: 26, gd: 73, pts: 93 },
  { pos: 2, club: "Liverpool", logo: "/img/i3.png", gp: 38, w: 28, d: 8, l: 2, f: 94, a: 26, gd: 68, pts: 92 },
  { pos: 3, club: "Chelsea", logo: "/img/06.png", gp: 38, w: 21, d: 11, l: 6, f: 76, a: 33, gd: 43, pts: 74 },
  { pos: 4, club: "Tottenham Hotspur", logo: "/img/05.png", gp: 38, w: 22, d: 5, l: 11, f: 69, a: 40, gd: 29, pts: 71 },
  { pos: 5, club: "Arsenal", logo: "/img/04.png", gp: 38, w: 22, d: 3, l: 13, f: 61, a: 48, gd: 13, pts: 69 },
  { pos: 6, club: "Manchester United", logo: "/img/i2.png", gp: 38, w: 16, d: 10, l: 12, f: 57, a: 57, gd: 0, pts: 58 },
];

export function Sports() {
  return (
    <section className="py-6 sm:py-10">
      <div
        className="relative overflow-hidden bg-cover bg-center p-4 sm:p-6"
        style={{
          backgroundImage:
            "linear-gradient(rgba(15,23,42,0.55), rgba(15,23,42,0.55)), url('/img/image-background.png')",
        }}
      >
        <div className="grid gap-4 sm:gap-5 grid-cols-1 lg:grid-cols-[0.9fr_1.4fr_1fr]">

          {/* Calendar */}
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="mb-3 text-sm font-semibold text-neutral-900">Jan 2022</p>
            <div className="grid grid-cols-7 gap-y-2 text-center text-xs text-neutral-500">
              {dayLabels.map((d) => (
                <div key={d} className="font-medium">{d}</div>
              ))}
            </div>
            <div className="mt-2 grid grid-cols-7 gap-y-2 text-center text-sm">
              {weeks.flat().map((cell, i) => (
                <div key={i} className="flex items-center justify-center">
                  <span className={`relative flex h-8 w-8 items-center justify-center rounded-full ${
                    cell.mute ? "text-neutral-300" : "text-neutral-700"
                  }`}>
                    {cell.badge && (
                      <img src={cell.badge} alt="" className="absolute inset-0 h-full w-full rounded-full object-cover" />
                    )}
                    <span className="relative text-xs">{cell.d}</span>
                  </span>
                </div>
              ))}
            </div>

            {/* Mobile action buttons */}
            <div className="mt-4 flex items-center gap-2 lg:hidden">
              <Link
                href="/"
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-500 px-3 py-2 text-xs font-semibold text-white"
              >
                🏠 Home
              </Link>
              <Link
                href="/profile/marked"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-neutral-100 text-base"
              >
                🔖
              </Link>
              <Link
                href="/profile/posts"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-neutral-100 text-base"
              >
                👤
              </Link>
              <Link
                href="/profile/send-post"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-neutral-100 text-base"
              >
                ⬆️
              </Link>
            </div>
          </div>

          {/* Standings — hidden on mobile */}
          <div className="hidden lg:block rounded-2xl bg-white p-5 shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-neutral-500">
                  <th className="pb-2 text-left font-medium">Club</th>
                  <th className="pb-2 text-right font-medium">GP</th>
                  <th className="pb-2 text-right font-medium">W</th>
                  <th className="pb-2 text-right font-medium">D</th>
                  <th className="pb-2 text-right font-medium">L</th>
                  <th className="pb-2 text-right font-medium">F</th>
                  <th className="pb-2 text-right font-medium">A</th>
                  <th className="pb-2 text-right font-medium">GD</th>
                  <th className="pb-2 text-right font-medium">Pts</th>
                </tr>
              </thead>
              <tbody>
                {standings.map((s) => (
                  <tr key={s.pos} className="border-t border-neutral-100">
                    <td className="py-2 text-left">
                      <div className="flex items-center gap-2">
                        <span className="text-neutral-400">{s.pos}</span>
                        <img src={s.logo} alt={s.club} className="h-5 w-5 object-contain" />
                        <span className="font-medium text-neutral-800">{s.club}</span>
                      </div>
                    </td>
                    <td className="py-2 text-right text-neutral-700">{s.gp}</td>
                    <td className="py-2 text-right text-neutral-700">{s.w}</td>
                    <td className="py-2 text-right text-neutral-700">{s.d}</td>
                    <td className="py-2 text-right text-neutral-700">{s.l}</td>
                    <td className="py-2 text-right text-neutral-700">{s.f}</td>
                    <td className="py-2 text-right text-neutral-700">{s.a}</td>
                    <td className="py-2 text-right text-neutral-700">{s.gd}</td>
                    <td className="py-2 text-right font-semibold text-neutral-900">{s.pts}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Competition image — hidden on mobile */}
          <div className="hidden lg:block overflow-hidden rounded-2xl">
            <img
              src="/img/competition.png"
              alt="Competition"
              className="h-full w-full object-cover rounded-2xl"
            />
          </div>

        </div>
      </div>
    </section>
  );
}