import { useEffect, useState } from "react";
import {CheckCircle2,FileText,IndianRupee,Loader2,ReceiptText,Search,XCircle} from "lucide-react";
import { Pagination } from "../../../components/common/pagination/Pagination";
import { Select } from "../../../components/common/select/Select";
import { Table, type TableHeader } from "../../../components/common/table/Table";
import useDebounce from "../../../hook/useDebounce";
import { formatDateTime } from "../../../utils/dateFormatter";
import { handleApiError } from "../../../utils/errorHandler";
import { formatCount } from "../../../utils/numberFormatter";
import { downloadPaymentReceipt,getCustomerPaymentHistory,} from "../services/payment.service";
import type {PaymentHistoryFilterStatus,PaymentHistoryItem,PaymentHistorySummary} from "../types/payment-history.types";
import { formatINR } from "../utils/formatCurrency";

const PAGE_SIZE = 5;

const TABLE_HEADERS: TableHeader[] = [
    "Payment Ref & Date",
    "Enterprise",
    "Quotation & Proposal",
    "Total Amount",
    "Amount Paid",
    "Status",
    { label: "Action", align: "center" },
];

export default function PaymentHistoryPage() {
    const [payments, setPayments] = useState<PaymentHistoryItem[]>([]);
    const [summary, setSummary] = useState<PaymentHistorySummary | null>(null);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(true);
    const [downloadingId, setDownloadingId] = useState<string | null>(null);

    const debouncedSearch = useDebounce(search, 500);

    useEffect(() => {
        let cancelled = false;

        const fetchPaymentHistory = async () => {
            setLoading(true);
            try {
                const data = await getCustomerPaymentHistory({
                    page: currentPage,
                    limit: PAGE_SIZE,
                    search: debouncedSearch.trim() || undefined,
                    status: statusFilter === "ALL" ? undefined : (statusFilter as PaymentHistoryFilterStatus),
                });

                if (cancelled) return;

                setPayments(data.items);
                setSummary(data.summary);
                setTotalPages(data.pagination.totalPages);
            } catch (error) {
                if (!cancelled) {
                    handleApiError(error, "Failed to load payment history");
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        void fetchPaymentHistory();

        return () => {
            cancelled = true;
        };
    }, [debouncedSearch, statusFilter, currentPage]);

    const handleSearchChange = (value: string) => {
        setSearch(value);
        setCurrentPage(1);
    };

    const handleStatusChange = (value: string) => {
        setStatusFilter(value);
        setCurrentPage(1);
    };

    const handleDownloadReceipt = async (payment: PaymentHistoryItem) => {
        if (downloadingId) return;

        setDownloadingId(payment.paymentId);
        try {
            const blob = await downloadPaymentReceipt(payment.paymentId);
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = `Dealio-Receipt-${payment.transactionCode}.pdf`;
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            handleApiError(error, "Failed to download payment receipt");
        } finally {
            setDownloadingId(null);
        }
    };

    return (
        <div className="w-full space-y-6 pb-12 animate-in fade-in duration-200">
            <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0e2238] tracking-tight leading-tight m-0">
                    Payment History
                </h1>
                <p className="text-slate-500 text-sm sm:text-[0.9375rem] mt-1.5 m-0">
                    Track your payments, total proposal amounts, and download official payment receipts.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 sm:p-5 flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#edf4fb] border border-[#dce8f5] flex items-center justify-center text-[#244673] shrink-0">
                        <IndianRupee size={20} />
                    </div>
                    <div className="min-w-0">
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                            Total Spent
                        </span>
                        <span className="block text-xl sm:text-2xl font-extrabold text-[#0F1D2F] mt-0.5 truncate">
                            {loading && !summary ? (
                                <Loader2 size={20} className="animate-spin text-slate-400 my-1" />
                            ) : (
                                formatINR(summary?.totalSpent ?? 0)
                            )}
                        </span>
                        <span className="block text-xs text-slate-500 mt-0.5">
                            Net completed payments
                        </span>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 sm:p-5 flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#edf4fb] border border-[#dce8f5] flex items-center justify-center text-[#244673] shrink-0">
                        <ReceiptText size={20} />
                    </div>
                    <div className="min-w-0">
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                            Total Payments
                        </span>
                        <span className="block text-xl sm:text-2xl font-extrabold text-[#0F1D2F] mt-0.5">
                            {loading && !summary ? (
                                <Loader2 size={20} className="animate-spin text-slate-400 my-1" />
                            ) : (
                                formatCount(summary?.totalPayments ?? 0)
                            )}
                        </span>
                        <span className="block text-xs text-slate-500 mt-0.5">
                            All payment records
                        </span>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 sm:p-5 flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200/70 flex items-center justify-center text-emerald-600 shrink-0">
                        <CheckCircle2 size={20} />
                    </div>
                    <div className="min-w-0">
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                            Completed
                        </span>
                        <span className="block text-xl sm:text-2xl font-extrabold text-[#0F1D2F] mt-0.5">
                            {loading && !summary ? (
                                <Loader2 size={20} className="animate-spin text-slate-400 my-1" />
                            ) : (
                                formatCount(summary?.completedPayments ?? 0)
                            )}
                        </span>
                        <span className="block text-xs text-slate-500 mt-0.5">
                            Successfully processed
                        </span>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 sm:p-5 flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-red-50 border border-red-200/70 flex items-center justify-center text-red-600 shrink-0">
                        <XCircle size={20} />
                    </div>
                    <div className="min-w-0">
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                            Failed
                        </span>
                        <span className="block text-xl sm:text-2xl font-extrabold text-[#0F1D2F] mt-0.5">
                            {loading && !summary ? (
                                <Loader2 size={20} className="animate-spin text-slate-400 my-1" />
                            ) : (
                                formatCount(summary?.failedPayments ?? 0)
                            )}
                        </span>
                        <span className="block text-xs text-slate-500 mt-0.5">
                            Declined or incomplete
                        </span>
                    </div>
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
                <div className="relative flex-1 sm:flex-initial">
                    <Search
                        size={16}
                        className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    />
                    <input
                        type="search"
                        value={search}
                        onChange={(e) => handleSearchChange(e.target.value)}
                        placeholder="Search payment ID, quotation, or enterprise"
                        aria-label="Search payments"
                        className="w-full sm:w-[340px] md:w-[400px] h-10 pl-10 pr-3.5 bg-white border border-slate-200/90 rounded-lg text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#355982]/20 focus:border-[#355982] shadow-xs transition-colors [&::-webkit-search-cancel-button]:cursor-pointer"
                    />
                </div>

                <Select
                    value={statusFilter}
                    onChange={handleStatusChange}
                    aria-label="Filter payments by status"
                    className="w-full sm:w-44"
                    options={[
                        { label: "All Statuses", value: "ALL" },
                        { label: "Completed", value: "PAID" },
                        { label: "Failed", value: "FAILED" },
                    ]}
                />
            </div>

            <Table
                headers={TABLE_HEADERS}
                loading={loading}
                loadingRows={PAGE_SIZE}
                isEmpty={!loading && payments.length === 0}
                emptyTitle="No payments found"
                pagination={
                    !loading && payments.length > 0 ? (
                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPageChange={setCurrentPage}
                        />
                    ) : undefined
                }
            >
                {payments.map((payment) => {
                    const { date, time } = formatDateTime(payment.paidAt ?? payment.createdAt);
                    const isFailed = payment.status === "FAILED";

                    return (
                        <tr
                            key={payment.paymentId}
                            className="hover:bg-slate-50/70 transition-colors"
                        >
                            <td className="py-4 px-6 whitespace-nowrap">
                                <span className="block text-xs sm:text-sm font-bold text-[#0F1D2F]">
                                    {payment.transactionCode}
                                </span>
                                <span className="block text-xs text-slate-500 mt-0.5">
                                    {date}, {time}
                                </span>
                            </td>

                            <td className="py-4 px-6 whitespace-nowrap">
                                <span className="text-xs sm:text-sm font-semibold text-slate-800">
                                    {payment.enterpriseName}
                                </span>
                            </td>

                            <td className="py-4 px-6 whitespace-nowrap">
                                <span className="block text-xs sm:text-sm font-semibold text-slate-800">
                                    {payment.quotationCode}
                                </span>
                                <span className="block text-xs text-slate-500 mt-0.5">
                                    {payment.proposalCode}
                                </span>
                            </td>

                            <td className="py-4 px-6 whitespace-nowrap">
                                <span className="text-xs sm:text-sm font-semibold text-slate-700">
                                    {formatINR(payment.proposalTotalAmount)}
                                </span>
                            </td>

                            <td className="py-4 px-6 whitespace-nowrap">
                                <span
                                    className={`text-xs sm:text-sm font-bold ${
                                        isFailed ? "text-red-600" : "text-[#0F1D2F]"
                                    }`}
                                >
                                    {formatINR(payment.amount)}
                                </span>
                            </td>

                            <td className="py-4 px-6 whitespace-nowrap">
                                <span
                                    className={`text-xs sm:text-sm font-semibold ${
                                        isFailed ? "text-red-600" : "text-emerald-600"
                                    }`}
                                >
                                    {isFailed ? "Failed" : "Completed"}
                                </span>
                            </td>

                            <td className="py-4 px-6 text-center whitespace-nowrap">
                                {isFailed ? (
                                    <span className="text-xs text-slate-400 select-none">—</span>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => void handleDownloadReceipt(payment)}
                                        disabled={downloadingId === payment.paymentId}
                                        className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-200/90 text-xs font-semibold text-slate-700 shadow-2xs transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                                    >
                                        {downloadingId === payment.paymentId ? (
                                            <Loader2 size={13} className="text-[#244673] animate-spin" />
                                        ) : (
                                            <FileText size={13} className="text-[#244673]" />
                                        )}
                                        <span>Receipt</span>
                                    </button>
                                )}
                            </td>
                        </tr>
                    );
                })}
            </Table>
        </div>
    );
}
