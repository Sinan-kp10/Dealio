export function AdminPaymentDetailsSkeleton() {
    return (
        <div className="w-full space-y-5 pb-12 animate-pulse">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="h-5 w-48 rounded-lg bg-slate-200" />
                <div className="h-10 w-44 rounded-xl bg-slate-200" />
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
                    <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="w-9 h-9 rounded-lg bg-slate-200 shrink-0" />
                            <div className="space-y-1.5">
                                <div className="h-4 w-48 rounded bg-slate-200" />
                                <div className="h-3 w-64 rounded bg-slate-100" />
                            </div>
                        </div>
                        <div className="h-8 w-24 rounded-lg bg-slate-200 shrink-0" />
                    </div>
                    <div className="p-5">
                        <div className="rounded-xl border border-slate-200/80 divide-y divide-slate-100">
                            {[1, 2, 3, 4].map((item) => (
                                <div key={item} className="px-4 py-3.5 flex items-center justify-between gap-4">
                                    <div className="h-3.5 w-24 rounded bg-slate-200" />
                                    <div className="h-4 w-32 rounded bg-slate-200" />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
                    <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-slate-200 shrink-0" />
                        <div className="space-y-1.5">
                            <div className="h-4 w-40 rounded bg-slate-200" />
                            <div className="h-3 w-60 rounded bg-slate-100" />
                        </div>
                    </div>
                    <div className="p-5">
                        <div className="rounded-xl border border-slate-200/80 divide-y divide-slate-100">
                            {[1, 2, 3].map((item) => (
                                <div key={item} className="px-4 py-3.5 flex items-center justify-between gap-4">
                                    <div className="space-y-1.5">
                                        <div className="h-4 w-44 rounded bg-slate-200" />
                                        <div className="h-3 w-56 rounded bg-slate-100" />
                                    </div>
                                    <div className="h-5 w-24 rounded bg-slate-200 shrink-0" />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
                    <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                            <div className="w-9 h-9 rounded-lg bg-slate-200 shrink-0" />
                            <div className="space-y-1.5">
                                <div className="h-4 w-44 rounded bg-slate-200" />
                                <div className="h-3 w-60 rounded bg-slate-100" />
                            </div>
                        </div>
                        <div className="h-8 w-24 rounded-lg bg-slate-200 shrink-0" />
                    </div>
                    <div className="p-5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="h-16 rounded-xl bg-slate-100" />
                            <div className="h-16 rounded-xl bg-slate-100" />
                            <div className="h-16 rounded-xl bg-slate-100 sm:col-span-2" />
                            <div className="h-16 rounded-xl bg-slate-100" />
                            <div className="h-16 rounded-xl bg-slate-100" />
                        </div>
                    </div>
                </section>

                <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden flex flex-col">
                    <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-slate-200 shrink-0" />
                        <div className="space-y-1.5">
                            <div className="h-4 w-48 rounded bg-slate-200" />
                            <div className="h-3 w-60 rounded bg-slate-100" />
                        </div>
                    </div>
                    <div className="p-5 flex-1 flex">
                        <div className="w-full h-44 rounded-xl bg-slate-100" />
                    </div>
                </section>
            </div>
        </div>
    );
}
