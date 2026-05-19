import Link from "next/link";
import { Image as ImageIcon, Plus, Send, Eye, FileText, Video, Trash2, Palette, Code2, AlignLeft, Link2 } from "lucide-react";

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

function Dropzone({ label }: { label: string }) {
  return (
    <div className="grid place-items-center rounded-xl border-2 border-dashed border-neutral-300 bg-neutral-50 p-10 text-center">
      <div className="grid h-16 w-16 place-items-center rounded-lg bg-neutral-200 text-neutral-400">
        <ImageIcon className="h-8 w-8" />
      </div>
      <div className="mt-3 text-xs text-neutral-500">{label}</div>
      <button className="mt-3 inline-flex items-center gap-1 rounded-md bg-neutral-100 px-3 py-1.5 text-xs">
        <Plus className="h-3 w-3" /> Select
      </button>
    </div>
  );
}

function GalleryItem({ img, deleting }: { img?: string; deleting?: boolean }) {
  return (
    <div className="relative grid aspect-square place-items-center rounded-lg border-2 border-dashed border-neutral-300 bg-neutral-100">
      {img ? (
        <img src={img} alt="" className="h-full w-full rounded-md object-cover" />
      ) : (
        <ImageIcon className="h-6 w-6 text-neutral-400" />
      )}
      {deleting && (
        <div className="absolute inset-0 grid place-items-center rounded-md bg-black/60">
          <Trash2 className="h-5 w-5 text-white" />
        </div>
      )}
    </div>
  );
}

const tabs = ["Marked", "Send Post", "Posts"];

export default function SendVideoPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <main className="mx-auto max-w-7xl px-6 py-6">
        <Breadcrumb label="Profile Send Post" />

        {/* Profile bar */}
        <div className="mt-4 flex flex-wrap items-center gap-4 rounded-xl bg-neutral-100 p-3">
          <img
            src="https://i.pravatar.cc/100?img=11"
            alt="Louis Hoebregts"
            className="-mt-10 h-14 w-14 rounded-md border-4 border-white shadow"
          />
          <div className="text-sm font-semibold text-neutral-900">Louis Hoebregts</div>
          <div className="mx-auto flex items-center gap-8 text-xs text-neutral-700">
            {tabs.map((t) => (
              <button key={t} className={`relative pb-1 ${t === "Send Post" ? "font-semibold text-neutral-900" : "text-neutral-500"}`}>
                {t}
                {t === "Send Post" && (
                  <span className="absolute -bottom-0.5 left-0 h-0.5 w-full rounded bg-red-500" />
                )}
              </button>
            ))}
          </div>
          <button className="inline-flex items-center gap-1 rounded-md bg-red-500 px-4 py-2 text-xs font-semibold text-white">
            Edit Profile
          </button>
        </div>

        {/* Toggle */}
        <div className="mt-6 flex items-center gap-3">
          <Link href="/profile/send-post" className="rounded-full px-3 py-1.5 text-xs text-neutral-500">
            Send Post
          </Link>
          <button className="inline-flex items-center gap-1 rounded-full bg-neutral-100 px-3 py-1.5 text-xs font-semibold text-neutral-900">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500" /> Send Video
          </button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Title">
                <input className="h-10 w-full rounded-md bg-neutral-100 px-3 text-sm outline-none" />
              </Field>
              <Field label="Add Tags">
                <div className="flex h-10 items-center rounded-md bg-neutral-100">
                  <input className="h-full flex-1 bg-transparent px-3 text-sm outline-none" />
                  <button className="mr-1 grid h-8 w-8 place-items-center rounded bg-neutral-200">
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </Field>
            </div>

            <div>
              <div className="mb-2 text-xs text-neutral-700">Explanation</div>
              <div className="rounded-xl border bg-white p-3">
                <Toolbar />
                <textarea placeholder="Type ..." className="mt-3 min-h-[220px] w-full rounded-lg bg-neutral-50 p-4 text-sm outline-none" />
              </div>
            </div>
          </div>

          <div>
            <div className="mb-2 text-xs text-neutral-700">Add Video</div>
            <div className="grid place-items-center rounded-xl border-2 border-dashed border-neutral-300 bg-neutral-50 p-10 text-center">
              <div className="grid h-16 w-16 place-items-center rounded-lg bg-neutral-200 text-neutral-400">
                <Video className="h-8 w-8" />
              </div>
              <div className="mt-3 text-xs text-neutral-500">Drop Video Here, Paste Or</div>
              <button className="mt-3 inline-flex items-center gap-1 rounded-md bg-neutral-100 px-3 py-1.5 text-xs">
                <Plus className="h-3 w-3" /> Select
              </button>
            </div>
            <div className="mt-4 flex items-center justify-end gap-2">
              <button className="inline-flex items-center gap-1 rounded-md bg-neutral-100 px-3 py-1.5 text-xs">
                <FileText className="h-3 w-3" /> Draft
              </button>
              <button className="inline-flex items-center gap-1 rounded-md bg-neutral-100 px-3 py-1.5 text-xs">
                <Eye className="h-3 w-3" /> Preview
              </button>
              <button className="inline-flex items-center gap-1 rounded-md bg-red-500 px-4 py-1.5 text-xs font-semibold text-white">
                <Send className="h-3 w-3" /> Public
              </button>
            </div>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="mt-8">
          <div className="mb-2 text-xs text-neutral-700">Image Gallery</div>
          <div className="rounded-xl border bg-white p-4">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_2fr]">
              <Dropzone label="Drop Image Here, Paste Or" />
              <div className="grid grid-cols-5 gap-3">
                <GalleryItem img="https://images.unsplash.com/photo-1583511655826-05700d52f4d9?w=200&h=200&fit=crop" />
                <GalleryItem deleting />
                {Array.from({ length: 8 }).map((_, i) => (
                  <GalleryItem key={i} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}