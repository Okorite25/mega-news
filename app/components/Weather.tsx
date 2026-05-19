import { Cloud, CloudRain, CloudSnow, Sun, CloudLightning, Moon } from "lucide-react";

const hours = [
  { t: "5 AM", v: 27 },
  { t: "8 AM", v: 19 },
  { t: "11 AM", v: 20 },
  { t: "2 PM", v: 25 },
  { t: "5 PM", v: 21 },
  { t: "8 PM", v: 28 },
  { t: "11 PM", v: 29 },
  { t: "2 AM", v: 21 },
];

const week = [
  { d: "Tue", icon: Sun, hi: 29, lo: 20, active: true },
  { d: "Wed", icon: CloudLightning, hi: 29, lo: 20 },
  { d: "Thu", icon: CloudRain, hi: 29, lo: 20 },
  { d: "Fri", icon: CloudRain, hi: 29, lo: 20 },
  { d: "Sat", icon: Sun, hi: 29, lo: 20 },
  { d: "Sun", icon: Moon, hi: 29, lo: 20 },
  { d: "Mon", icon: CloudRain, hi: 29, lo: 20 },
  { d: "Tue", icon: CloudRain, hi: 29, lo: 20 },
];

const cities = [
  {
    city: "Ankara",
    time: "Tuesday 2:00 PM",
    temp: 32,
    icon: Sun,
    precipitation: "0%",
    humidity: "41%",
    wind: "27 Km/H",
    bg: "from-orange-500 to-orange-400",
    image: "https://images.unsplash.com/photo-1597211833712-5e41faa202ea?w=600&h=400&fit=crop",
  },
  {
    city: "Alaska",
    time: "Tuesday 3:00 AM",
    temp: 16,
    icon: CloudSnow,
    precipitation: "18%",
    humidity: "32%",
    wind: "16 Km/H",
    bg: "from-sky-500 to-cyan-400",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600&h=400&fit=crop",
  },
  {
    city: "Berlin",
    time: "Tuesday 1:00 PM",
    temp: 24,
    icon: CloudRain,
    precipitation: "70%",
    humidity: "50%",
    wind: "14 Km/H",
    bg: "from-emerald-600 to-green-500",
    image: "https://images.unsplash.com/photo-1559564484-0a8e3c8e0d4f?w=600&h=400&fit=crop",
  },
  {
    city: "Paris",
    time: "Tuesday 10:00 PM",
    temp: 27,
    icon: Moon,
    precipitation: "10%",
    humidity: "44%",
    wind: "14 Km/H",
    bg: "from-fuchsia-600 to-purple-500",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&fit=crop",
  },
];

function MiniChart() {
  // Simple SVG line chart
  const max = Math.max(...hours.map((h) => h.v));
  const min = Math.min(...hours.map((h) => h.v));
  const w = 600;
  const h = 110;
  const pts = hours.map((p, i) => {
    const x = (i / (hours.length - 1)) * w;
    const y = h - ((p.v - min) / (max - min || 1)) * h * 0.7 - 15;
    return [x, y] as const;
  });
  const d = pts
    .map((p, i) => {
      if (i === 0) return `M ${p[0]} ${p[1]}`;
      const prev = pts[i - 1];
      const cx = (prev[0] + p[0]) / 2;
      return `Q ${cx} ${prev[1]} ${cx} ${(prev[1] + p[1]) / 2} T ${p[0]} ${p[1]}`;
    })
    .join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h + 20}`} className="w-full">
      <path d={d} fill="none" stroke="rgb(251 146 60)" strokeWidth="2" />
      {pts.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="3" fill="rgb(251 146 60)" />
          <text x={x} y={y - 8} textAnchor="middle" className="fill-neutral-500 text-[10px]">
            {hours[i].v}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function Weather() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-10">
      <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
        {/* Main panel */}
        <div className="rounded-lg bg-white p-6 shadow-sm">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3">
              <Sun className="h-12 w-12 fill-yellow-300 text-yellow-400" />
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-light text-neutral-900">29</span>
                  <span className="text-sm text-neutral-500">°C</span>
                </div>
                <div className="mt-1 text-[11px] text-neutral-500">
                  <div>Precipitation: 2%</div>
                  <div>Humidity: 70%</div>
                  <div>Wind: 3 Km/H</div>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-semibold text-neutral-900">New York, NY</div>
              <div className="mt-1 text-xs text-neutral-500">Wednesday 04:00</div>
            </div>
          </div>

          <div className="mt-6">
            <MiniChart />
            <div className="mt-1 grid grid-cols-8 text-center text-[10px] text-neutral-500">
              {hours.map((h) => (
                <div key={h.t}>{h.t}</div>
              ))}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-8 gap-1 rounded-xl bg-neutral-50 p-3 text-center">
            {week.map((d, i) => {
              const Icon = d.icon;
              return (
                <div
                  key={i}
                  className={`rounded-lg px-1 py-2 ${d.active ? "bg-white shadow-sm" : ""}`}
                >
                  <div className="text-xs font-semibold text-neutral-700">{d.d}</div>
                  <Icon className="mx-auto mt-1 h-5 w-5 text-neutral-500" />
                  <div className="mt-1 text-[10px]">
                    <span className="font-semibold text-neutral-700">{d.hi}°</span>
                    <span className="ml-1 text-neutral-400">{d.lo}°</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* City tiles */}
        <div className="grid grid-cols-2 gap-4">
          {cities.map((c) => {
            const Icon = c.icon;
            return (
              <div
                key={c.city}
                className={`relative overflow-hidden rounded-lg bg-linear-to-br ${c.bg} p-4 text-white shadow-sm`}
              >
                <div
                  className="absolute inset-0 opacity-20 mix-blend-overlay"
                  style={{ backgroundImage: `url(${c.image})`, backgroundSize: "cover" }}
                />
                <div className="relative flex items-start justify-between text-[10px]">
                  <div className="space-y-0.5">
                    <div>Precipitation: {c.precipitation}</div>
                    <div>Humidity: {c.humidity}</div>
                    <div>Wind: {c.wind}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold">{c.city}</div>
                    <div className="opacity-90">{c.time}</div>
                  </div>
                </div>
                <div className="relative mt-4 flex items-end justify-end gap-2">
                  <Icon className="h-10 w-10" />
                  <div className="flex items-baseline">
                    <span className="text-3xl font-light">{c.temp}</span>
                    <span className="ml-1 text-xs">°C</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
