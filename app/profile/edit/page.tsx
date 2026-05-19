import { Image as ImageIcon, Plus, Save } from "lucide-react";

const tabs = ["Marked", "Send Post", "Posts"];

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-2 text-xs text-neutral-700">{label}</div>
      {children}
    </div>
  );
}

function Toolbar() {
  return (
    <div className="flex flex-wrap items-center gap-2 border-b pb-3 text-sm text-neutral-500">
      <button className="rounded px-2 py-1 hover:bg-neutral-100">B</button>
      <button className="rounded px-2 py-1 hover:bg-neutral-100 italic">
        I
      </button>
      <button className="rounded px-2 py-1 hover:bg-neutral-100 underline">
        U
      </button>
      <button className="rounded px-2 py-1 hover:bg-neutral-100">
        Link
      </button>
      <button className="rounded px-2 py-1 hover:bg-neutral-100">
        Quote
      </button>
    </div>
  );
}

function Dropzone({ label }: { label: string }) {
  return (
    <div className="grid place-items-center rounded-xl border-2 border-dashed border-neutral-300 bg-neutral-50 p-8 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-lg bg-neutral-200 text-neutral-400">
        <ImageIcon className="h-7 w-7" />
      </div>

      <div className="mt-2 text-xs text-neutral-500">{label}</div>

      <button className="mt-2 inline-flex items-center gap-1 rounded-md bg-neutral-100 px-3 py-1.5 text-xs">
        <Plus className="h-3 w-3" />
        Select
      </button>
    </div>
  );
}

export default function ProfileEditPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <main className="mx-auto max-w-7xl px-6 py-6">
        {/* Breadcrumb */}
        <div className="mb-4 flex items-center gap-2 text-xs text-neutral-500">
          <span className="hover:text-neutral-900">Home</span>
          <span>›</span>
          <span className="text-neutral-700">Profile Edit</span>
        </div>

        {/* Profile Header */}
        <div className="mt-4 flex flex-wrap items-center gap-4 rounded-xl bg-neutral-100 p-3">
          <img
            src="https://i.pravatar.cc/100?img=11"
            alt="Profile"
            className="-mt-10 h-14 w-14 rounded-md border-4 border-white shadow"
          />

          <div className="text-sm font-semibold text-neutral-900">
            Louis Hoebregts
          </div>

          <div className="mx-auto flex items-center gap-8 text-xs text-neutral-700">
            {tabs.map((t) => (
              <button
                key={t}
                className={`relative pb-1 ${
                  t === "Posts"
                    ? "font-semibold text-neutral-900"
                    : "text-neutral-500"
                }`}
              >
                {t}

                {t === "Posts" && (
                  <span className="absolute -bottom-0.5 left-0 h-0.5 w-full rounded bg-red-500" />
                )}
              </button>
            ))}
          </div>

          <button className="inline-flex items-center gap-1 rounded-md bg-red-500 px-4 py-2 text-xs font-semibold text-white">
            Edit Profile
          </button>
        </div>

        <div className="mt-6 space-y-4">
          {/* Form Fields */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Field label="First Name">
              <input className="h-10 w-full rounded-md bg-neutral-100 px-3 text-sm outline-none" />
            </Field>

            <Field label="Last Name">
              <input className="h-10 w-full rounded-md bg-neutral-100 px-3 text-sm outline-none" />
            </Field>

            <Field label="User Name">
              <input className="h-10 w-full rounded-md bg-neutral-100 px-3 text-sm outline-none" />
            </Field>

            <Field label="Old Password">
              <input
                type="password"
                className="h-10 w-full rounded-md bg-neutral-100 px-3 text-sm outline-none"
              />
            </Field>

            <Field label="Password">
              <input
                type="password"
                className="h-10 w-full rounded-md bg-neutral-100 px-3 text-sm outline-none"
              />
            </Field>

            <Field label="Email">
              <input className="h-10 w-full rounded-md bg-neutral-100 px-3 text-sm outline-none" />
            </Field>
          </div>

          {/* Banner Upload */}
          <div>
            <div className="mb-2 text-xs text-neutral-700">
              Add Banner
            </div>

            <div className="grid place-items-center rounded-xl border-2 border-dashed border-neutral-300 bg-neutral-50 p-8 text-center">
              <div className="grid h-14 w-14 place-items-center rounded-lg bg-neutral-200 text-neutral-400">
                <ImageIcon className="h-7 w-7" />
              </div>

              <div className="mt-2 text-xs text-neutral-500">
                Drop Image Here, Paste Or
              </div>

              <button className="mt-2 inline-flex items-center gap-1 rounded-md bg-neutral-100 px-3 py-1.5 text-xs">
                <Plus className="h-3 w-3" />
                Select
              </button>
            </div>
          </div>

          {/* Editor Section */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
            <div>
              <div className="mb-2 text-xs text-neutral-700">
                Explanation
              </div>

              <div className="rounded-xl border bg-white p-3">
                <Toolbar />

                <textarea
                  placeholder="Type ..."
                  className="mt-3 min-h-[220px] w-full rounded-lg bg-neutral-50 p-4 text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <div className="mb-2 text-xs text-neutral-700">
                Add Image
              </div>

              <Dropzone label="Drop Image Here, Paste Or" />
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <button className="inline-flex items-center gap-1 rounded-md bg-red-500 px-5 py-2 text-xs font-semibold text-white">
              <Save className="h-3 w-3" />
              Save
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
