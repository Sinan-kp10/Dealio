import { Table, type TableHeader } from "../../../components/common/table/Table";

const SKELETON_HEADERS: TableHeader[] = [
    "Payment Ref & Date",
    "Enterprise",
    "Quotation & Proposal",
    "Total Amount",
    "Amount Paid",
    "Status",
    { label: "Action", align: "center" },
];

export function PaymentHistorySkeleton() {
    return (
        <div className="w-full space-y-6 pb-12 animate-pulse">
            <div className="space-y-2">
                <div className="h-8 sm:h-9 w-56 sm:w-64 bg-slate-200 rounded-lg" />
                <div className="h-4 w-full max-w-md bg-slate-100 rounded" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                {[0, 1, 2, 3].map((card) => (
                    <div
                        key={card}
                        className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 sm:p-5 flex items-center gap-4"
                    >
                        <div className="w-11 h-11 rounded-xl bg-slate-200 shrink-0" />
                        <div className="min-w-0 flex-1 space-y-2">
                            <div className="h-3 w-24 bg-slate-100 rounded" />
                            <div className="h-6 sm:h-7 w-20 bg-slate-200 rounded-md" />
                            <div className="h-3 w-28 bg-slate-100 rounded" />
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
                <div className="w-full sm:w-[340px] md:w-[400px] h-10 bg-white border border-slate-200/90 rounded-lg" />
                <div className="w-full sm:w-44 h-10 bg-white border border-slate-200/90 rounded-lg" />
            </div>

            <Table headers={SKELETON_HEADERS} loading loadingRows={5} />
        </div>
    );
}
