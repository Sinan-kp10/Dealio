export function CustomerDetailsSkeleton() {
    return (
        <div className="w-full space-y-5 pb-12 animate-pulse">
            <div className="h-5 w-36 bg-slate-200/80 rounded-lg" />

            {/* Unified Profile Card Skeleton */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
                <div className="px-5 py-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-slate-200/80 shrink-0" />
                        <div className="space-y-2">
                            <div className="h-5 w-40 bg-slate-200/80 rounded-md" />
                            <div className="h-3.5 w-44 bg-slate-100 rounded-md" />
                        </div>
                    </div>
                    <div className="h-8 w-36 bg-slate-200/80 rounded-lg" />
                </div>

                <div className="px-5 py-4 sm:px-6 bg-slate-50/70 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <div className="h-3 w-24 bg-slate-100 rounded-md" />
                        <div className="h-4 w-36 bg-slate-200/80 rounded-md" />
                    </div>
                    <div className="space-y-2">
                        <div className="h-3 w-24 bg-slate-100 rounded-md" />
                        <div className="h-4 w-28 bg-slate-200/80 rounded-md" />
                    </div>
                </div>
            </div>

            {/* KPI Skeleton */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[1, 2, 3].map((item) => (
                    <div
                        key={item}
                        className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 flex items-center gap-4"
                    >
                        <div className="w-11 h-11 rounded-xl bg-slate-200/80 shrink-0" />
                        <div className="space-y-2 flex-1">
                            <div className="h-3.5 w-32 bg-slate-100 rounded-md" />
                            <div className="h-6 w-20 bg-slate-200/80 rounded-md" />
                        </div>
                    </div>
                ))}
            </div>

            {/* Recent Quotations & Payments Skeleton */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {[1, 2].map((card) => (
                    <div
                        key={card}
                        className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden"
                    >
                        <div className="px-6 py-4 bg-slate-50/90 border-b border-slate-200/80 flex justify-between">
                            <div className="h-4 w-36 bg-slate-200/80 rounded-md" />
                            <div className="h-3 w-12 bg-slate-100 rounded-md" />
                        </div>
                        <div className="divide-y divide-slate-100">
                            {[1, 2, 3].map((row) => (
                                <div key={row} className="px-6 py-4 flex items-center justify-between">
                                    <div className="space-y-2">
                                        <div className="h-4 w-32 bg-slate-200/80 rounded-md" />
                                        <div className="h-3 w-20 bg-slate-100 rounded-md" />
                                    </div>
                                    <div className="h-5 w-16 bg-slate-200/80 rounded-full" />
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
