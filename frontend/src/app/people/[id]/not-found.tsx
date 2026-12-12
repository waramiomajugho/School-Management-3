import Link from "next/link";

export default function PersonNotFound() {
  return (
    <div className="space-y-4 rounded-lg border border-slate-200 bg-white p-6">
      <h1 className="text-xl font-bold text-slate-900">Person Not Found</h1>
      <p className="text-sm text-slate-600">
        We could not find a student or teacher with that ID.
      </p>
      <Link
        href="/people"
        className="inline-block rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
      >
        Back to People Directory
      </Link>
    </div>
  );
}