import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-4">
      <div className="text-center">
        <h1 className="text-[140px] font-extrabold leading-none tracking-tight text-orange-500">404</h1>
        <p className="mt-4 text-xs uppercase tracking-wide text-neutral-500">
          OOPS! Page You're Looking For Doesn't Exist. Please Use Search For Help
        </p>
        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-md bg-orange-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-orange-600"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}