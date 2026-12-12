import Link from "next/link";

export default function GlobalNotFound() {
  return (
    <div className="space-y-4 rounded-lg border border-slate-200 bg-white p-6">
      <h1 className="text-xl font-bold text-slate-900">Page Not Found</h1>
      <p className="text-sm text-slate-600">
        The page you are looking for does not exist.
      </p>
      <Link
        href="/"
        className="inline-block rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
      >
        Go Home
      </Link>
    </div>
  );
}