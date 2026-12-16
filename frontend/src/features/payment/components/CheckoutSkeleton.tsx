export function CheckoutSkeleton() {
    return (
        <div className="w-full space-y-6 pb-12 animate-pulse">
            <div className="h-5 w-36 bg-slate-200 rounded-md" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-7 w-full h-full bg-white rounded-2xl border border-[#dce8f5] shadow-xs p-5 sm:p-7 flex flex-col gap-6">
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded-lg bg-slate-200 shrink-0" />
                                <div className="h-6 sm:h-7 w-64 sm:w-80 bg-slate-200 rounded-lg" />
                            </div>
                            <div className="space-y-1.5 pt-0.5">
                                <div className="h-3.5 w-full max-w-lg bg-slate-100 rounded" />
                                <div className="h-3.5 w-2/3 bg-slate-100 rounded sm:hidden" />
                            </div>
                        </div>

                        <div className="space-y-2.5">
                            <div className="h-3.5 w-64 bg-slate-100 rounded" />

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                {[0, 1, 2, 3].map((item) => (
                                    <div
                                        key={item}
                                        className="rounded-xl border border-slate-200 px-3 py-3 flex flex-col items-center justify-center gap-1.5"
                                    >
                                        <div className="h-4 w-20 bg-slate-200 rounded" />
                                        <div className="h-3.5 w-14 bg-slate-100 rounded" />
                                        {item === 0 && (
                                            <div className="h-3 w-16 bg-slate-100 rounded mt-0.5" />
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-xl border border-slate-200 bg-slate-50/40 px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="flex-1 min-w-0 space-y-2">
                                <div className="h-3 w-44 bg-slate-200 rounded" />
                                <div className="h-7 sm:h-8 w-36 bg-slate-200 rounded-lg" />
                            </div>
                            <div className="h-4 w-28 bg-slate-200 rounded shrink-0" />
                        </div>
                    </div>

                    <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 sm:p-5 flex items-start gap-3.5">
                        <div className="w-10 h-10 rounded-xl bg-slate-200 shrink-0" />
                        <div className="flex-1 space-y-2">
                            <div className="h-4 w-40 bg-slate-200 rounded" />
                            <div className="space-y-1.5">
                                <div className="h-3 w-full bg-slate-100 rounded" />
                                <div className="h-3 w-11/12 bg-slate-100 rounded" />
                                <div className="h-3 w-3/4 bg-slate-100 rounded" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-5 w-full h-full bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 sm:p-6 flex flex-col justify-between gap-5">
                    <div className="space-y-5">
                        <div className="pb-4 border-b border-slate-100">
                            <div className="h-6 w-40 bg-slate-200 rounded-lg" />
                        </div>

                        <div className="pb-4 border-b border-slate-100 space-y-2.5">
                            <div className="flex items-center justify-between gap-3">
                                <div className="h-4 w-20 bg-slate-100 rounded" />
                                <div className="h-4 w-32 bg-slate-200 rounded" />
                            </div>
                            <div className="flex items-center justify-between gap-3">
                                <div className="h-4 w-20 bg-slate-100 rounded" />
                                <div className="h-4 w-36 bg-slate-200 rounded" />
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="h-4 w-16 bg-slate-100 rounded" />
                                <div className="h-4 w-16 bg-slate-200 rounded" />
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="h-4 w-20 bg-slate-100 rounded" />
                                <div className="h-4 w-24 bg-slate-200 rounded" />
                            </div>
                        </div>

                        <div className="pb-4 border-b border-slate-100">
                            <div className="flex items-center justify-between">
                                <div className="h-4 w-24 bg-slate-100 rounded" />
                                <div className="h-4 w-12 bg-slate-200 rounded" />
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="h-5 w-28 bg-slate-200 rounded" />
                            <div className="h-6 sm:h-7 w-24 bg-slate-200 rounded-lg" />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-4 space-y-2">
                            <div className="flex items-center justify-between gap-2">
                                <div className="h-4 w-36 bg-slate-200 rounded" />
                                <div className="h-6 sm:h-7 w-24 bg-slate-200 rounded-lg" />
                            </div>
                            <div className="flex items-center justify-between pt-1 border-t border-slate-200/70">
                                <div className="h-3.5 w-28 bg-slate-100 rounded" />
                                <div className="h-3.5 w-20 bg-slate-200 rounded" />
                            </div>
                        </div>

                        <div className="h-12 w-full bg-slate-200 rounded-xl" />
                    </div>
                </div>
            </div>
        </div>
    );
}
