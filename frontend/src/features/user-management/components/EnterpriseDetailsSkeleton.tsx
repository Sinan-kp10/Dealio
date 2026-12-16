export function EnterpriseDetailsSkeleton() {
    return (
        <div className="w-full space-y-5 pb-12 animate-pulse">
            <div className="h-5 w-36 bg-slate-200/80 rounded-lg" />

            {/* Header Skeleton */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs px-5 py-4 sm:px-6 sm:py-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-slate-200/80 shrink-0" />
                        <div className="space-y-2">
                            <div className="h-5 w-44 bg-slate-200/80 rounded-md" />
                            <div className="h-3.5 w-36 bg-slate-100 rounded-md" />
                        </div>
                    </div>
                    <div className="h-8 w-36 bg-slate-200/80 rounded-lg" />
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

            {/* Enterprise Information Skeleton */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
                <div className="px-6 py-4 bg-slate-50/90 border-b border-slate-200/80">
                    <div className="h-4 w-40 bg-slate-200/80 rounded-md" />
                </div>
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {[1, 2, 3, 4].map((item) => (
                        <div key={item} className="space-y-2">
                            <div className="h-3 w-24 bg-slate-100 rounded-md" />
                            <div className="h-4 w-36 bg-slate-200/80 rounded-md" />
                        </div>
                    ))}
                    <div className="md:col-span-1 xl:col-span-2 space-y-2">
                        <div className="h-3 w-24 bg-slate-100 rounded-md" />
                        <div className="flex gap-2">
                            <div className="h-6 w-20 bg-slate-200/80 rounded-lg" />
                            <div className="h-6 w-24 bg-slate-200/80 rounded-lg" />
                        </div>
                    </div>
                    <div className="md:col-span-2 xl:col-span-3 pt-4 border-t border-slate-100 space-y-2">
                        <div className="h-3 w-24 bg-slate-100 rounded-md" />
                        <div className="h-4 w-2/3 bg-slate-200/80 rounded-md" />
                    </div>
                </div>
            </div>

            {/* KYC & Bank Skeleton */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {[1, 2].map((card) => (
                    <div
                        key={card}
                        className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden"
                    >
                        <div className="px-6 py-4 bg-slate-50/90 border-b border-slate-200/80">
                            <div className="h-4 w-36 bg-slate-200/80 rounded-md" />
                        </div>
                        <div className="p-6 space-y-5">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <div className="h-3 w-20 bg-slate-100 rounded-md" />
                                    <div className="h-4 w-28 bg-slate-200/80 rounded-md" />
                                </div>
                                <div className="space-y-2">
                                    <div className="h-3 w-20 bg-slate-100 rounded-md" />
                                    <div className="h-4 w-28 bg-slate-200/80 rounded-md" />
                                </div>
                            </div>
                            <div className="h-[72px] w-full bg-slate-100 rounded-xl" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
