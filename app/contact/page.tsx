import Link from "next/link";
import { Send, Folder, Plus, Image as ImageIcon, Palette, Code2, AlignLeft, Link2 } from "lucide-react";

function Breadcrumb({ label }: { label: string }) {
  return (
    <div className="mb-4 flex items-center gap-2 text-xs text-neutral-500">
      <Link href="/" className="hover:text-neutral-900">Home</Link>
      <span>›</span>
      <span className="text-neutral-700">{label}</span>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-2 text-xs text-neutral-700">{label}</div>
      {children}
    </div>
  );
}

function Toolbar() {
  const items = [
    { icon: ImageIcon, label: "Image" },
    { icon: Palette, label: "Color" },
    { icon: Code2, label: "Text" },
    { icon: AlignLeft, label: "Align" },
    { icon: Link2, label: "Link" },
  ];
  return (
    <div className="flex flex-wrap items-center gap-2">
      {items.map((it) => (
        <button key={it.label} className="inline-flex items-center gap-1 rounded-md bg-neutral-100 px-3 py-1.5 text-xs text-neutral-700">
          <it.icon className="h-3 w-3" /> {it.label}
        </button>
      ))}
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <main className="mx-auto max-w-7xl px-6 py-6">
        <Breadcrumb label="Contact Us" />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Field label="Subject">
                <input className="text-black h-10 w-full rounded-md bg-neutral-100 px-3 text-sm outline-none" />
              </Field>
              <Field label="Name">
                <input
                type="text"
                placeholder="Full Name"className=" text-black h-10 w-full rounded-md bg-neutral-100 px-3 text-sm outline-none" />
              </Field>
              <Field label="Email">
                <input 
                type="text"
                placeholder="example@gmail.com"
                className="h-10 w-full rounded-md bg-neutral-100 px-3 text-sm outline-none text-black" />
                
              </Field>
            </div>

            <div>
              <div className="mb-2 text-xs text-neutral-700">Explanation</div>
              <div className="rounded-xl border bg-white p-3">
                <Toolbar />
                <textarea
                  placeholder="Type ..."
                  className="text-black mt-3 min-h-[260px] w-full rounded-lg bg-neutral-50 p-4 text-sm outline-none"
                />
              </div>
            </div>
          </div>

          <div>
            <div className="mb-2 text-xs text-neutral-700">Add File</div>
            <div className="grid place-items-center rounded-xl border-2 border-dashed border-neutral-300 bg-neutral-50 p-10 text-center">
              <div className="grid h-16 w-16 place-items-center rounded-lg bg-neutral-200 text-neutral-400">
                <Folder className="h-8 w-8" />
              </div>
              <div className="mt-3 text-xs text-neutral-500">Drop File Here, Paste Or</div>
              <button className="mt-3 inline-flex items-center gap-1 rounded-md bg-neutral-100 px-3 py-1.5 text-xs">
                <Plus className="h-3 w-3" /> Select
              </button>
            </div>
            <div className="mt-4 flex justify-end">
              <button className="inline-flex items-center gap-1 rounded-md bg-red-500 px-5 py-2 text-xs font-semibold text-white">
                <Send className="h-3 w-3" /> Send
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}