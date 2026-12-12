export default function PeopleLoading() {
  return (
    <div className="space-y-4 rounded-lg border border-slate-200 bg-white p-6">
      <p className="text-sm font-medium text-slate-500">Loading people...</p>
      <div className="h-5 w-48 rounded bg-slate-200" />
      <div className="h-14 w-full rounded bg-slate-100" />
      <div className="h-14 w-full rounded bg-slate-100" />
    </div>
  );
}