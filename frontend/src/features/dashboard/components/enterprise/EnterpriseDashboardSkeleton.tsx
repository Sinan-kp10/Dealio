export function EnterpriseDashboardSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-xs flex items-center justify-between gap-4"
          >
            <div className="space-y-2.5 flex-1">
              <div className="h-3 w-24 rounded bg-slate-200" />
              <div className="h-7 w-28 rounded bg-slate-200" />
            </div>
            <div className="w-11 h-11 rounded-xl bg-slate-100 shrink-0" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="space-y-2">
              <div className="h-4 w-36 rounded bg-slate-200" />
              <div className="h-3 w-56 rounded bg-slate-100" />
            </div>
            <div className="flex items-center gap-3">
              <div className="h-3 w-24 rounded bg-slate-100 hidden sm:block" />
              <div className="h-9 w-28 rounded-xl bg-slate-100" />
            </div>
          </div>
          <div className="h-72 w-full rounded-xl bg-slate-100" />
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="h-4 w-32 rounded bg-slate-200" />
            <div className="h-3 w-44 rounded bg-slate-100" />
          </div>
          <div className="h-44 w-44 rounded-full bg-slate-100 mx-auto my-2" />
          <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-slate-100">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-3.5 rounded bg-slate-100" />
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <div className="h-4 w-44 rounded bg-slate-200" />
            <div className="h-3 w-56 rounded bg-slate-100" />
          </div>
          <div className="h-3.5 w-14 rounded bg-slate-100" />
        </div>

        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="rounded-xl bg-slate-50 border border-slate-200/70 px-4 sm:px-6 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 items-center gap-3"
            >
              <div className="lg:col-span-4 h-4 w-40 rounded bg-slate-200" />
              <div className="lg:col-span-3 h-3.5 w-28 rounded bg-slate-200" />
              <div className="lg:col-span-2 h-3.5 w-16 rounded bg-slate-100" />
              <div className="lg:col-span-2 h-3.5 w-20 rounded bg-slate-100" />
              <div className="lg:col-span-1 h-3.5 w-10 rounded bg-slate-200 lg:ml-auto" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
