import Link from "next/link";
import { Mail, Phone, Printer, MapPin, Clock, Play } from "lucide-react";

const team = [
  { name: "Behzad Pashaei", role: "Designer", avatar: "/img/avatar5.png" },
  { name: "Cassie Evans", role: "Programmer", avatar: "/img/avatar6.png" },
  { name: "Louis Hoebregts", role: "Marketing", avatar: "/img/avatar7.png" },
  { name: "Patricia", role: "Administrative", avatar: "/img/avatar8.png" },
  { name: "James Hoebregts", role: "CEO", avatar: "/img/avatar9.png" },
  { name: "Jon Kantner", role: "Financial", avatar: "/img/avatar10.png" },
];

const info = [
  { icon: <Mail className="h-4 w-4" />, label: "Email", value: "Management@Mega.News" },
  { icon: <Phone className="h-4 w-4" />, label: "Phone Number", value: "+1(234) 567-8910" },
  { icon: <Printer className="h-4 w-4" />, label: "Fax", value: "+1(234) 567-8910" },
  { icon: <MapPin className="h-4 w-4" />, label: "Address", value: "1234 Foxrun St, New Lenox, IL 123456" },
  { icon: <Clock className="h-4 w-4" />, label: null, value: "Responding 24 Hours A Day, 7 Days A Week" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <main className="mx-auto max-w-7xl px-6 py-6">

        {/* Breadcrumb */}
        <div className="mb-4 flex items-center gap-2 text-xs text-neutral-500">
          <Link href="/" className="hover:text-neutral-900">Home</Link>
          <span>›</span>
          <span className="text-neutral-700">About Us</span>
        </div>

        {/* Hero section */}
        <div className="rounded-lg bg-neutral-200 p-8 shadow-sm">
          <h1 className="mb-6 text-2xl font-bold text-neutral-900">
            We pay attention to your needs and do the best design.
          </h1>
          <div className="grid gap-8 lg:grid-cols-2">
           <p className="text-sm leading-7 text-neutral-600">
                At MEGA.news, we are dedicated to delivering stories that matter. Our team of passionate 
                journalists, designers, and storytellers work around the clock to bring you accurate, 
                engaging, and thought-provoking content across every category - from breaking news and 
                technology to culture, travel, and beyond. We believe that great journalism is not just 
                about reporting facts, but about connecting people to the world around them. Every story 
                we tell is crafted with care, integrity, and a deep respect for our readers. Whether you 
                are here for the latest headlines or an in-depth feature, we are committed to giving you 
                the best possible reading experience - because you deserve nothing less.
           </p>

            {/* Video */}
            <div className="relative overflow-hidden rounded-xl bg-neutral-900">
              <img
                src="/img/avatar1.png"
                alt="About video thumbnail"
                className="h-full w-full object-cover opacity-80"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 shadow-lg hover:bg-white">
                  <Play className="ml-1 h-7 w-7 fill-red-500 text-red-500" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Map + Info */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {/* Map */}
          <div className="overflow-hidden rounded-2xl shadow-sm">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2970.123456789!2d-87.123456!3d41.123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDA3JzM2LjQiTiA4N8KwMDcnMjQuNCJX!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="300"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-2xl"
            />
          </div>

          {/* Info */}
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <span className="h-3 w-1 rounded-sm bg-red-500" />
              <h3 className="text-sm font-semibold text-neutral-900">Mega News Information</h3>
            </div>
            <ul className="space-y-4">
              {info.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-neutral-700">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-neutral-100 text-neutral-500">
                    {item.icon}
                  </span>
                  <span>
                    {item.label && (
                      <span className="font-medium text-neutral-900">{item.label} : </span>
                    )}
                    {item.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Team */}
        <div className="mt-10">
          <div className="mb-4 flex items-center gap-2">
            <span className="h-3 w-1 rounded-sm bg-red-500" />
            <h3 className="text-sm font-semibold text-neutral-900">Mega News Team</h3>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {team.map((member) => (
              <div key={member.name} className="flex flex-col items-center rounded-2xl bg-white p-4 shadow-sm">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="h-20 w-20 rounded-xl object-cover"
                />
                <div className="mt-3 text-center">
                  <div className="text-[11px] text-neutral-500">{member.role}</div>
                  <div className="mt-1 text-xs font-semibold text-neutral-900">{member.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
}