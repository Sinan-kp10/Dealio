import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { APP_ROUTES } from "../../../constants/routes.constants";
import {CheckCircle2,Clock,Eye,FileDown,FileSpreadsheet,IndianRupee,Landmark,Loader2,Search,X,} from "lucide-react";
import { Pagination } from "../../../components/common/pagination/Pagination";
import { Select } from "../../../components/common/select/Select";
import { Table, type TableHeader } from "../../../components/common/table/Table";
import useDebounce from "../../../hook/useDebounce";
import { handleApiError } from "../../../utils/errorHandler";
import { exportAdminPaymentsExcel, exportAdminPaymentsPdf, getAdminPayments } from "../services/admin-payment.service";
import type {AdminPaymentListItem,AdminPaymentSummary,AdminPayoutFilterStatus,} from "../types/admin-payment.types";
import { formatINR } from "../utils/formatCurrency";

const PAGE_SIZE = 5;

const TABLE_HEADERS: TableHeader[] = [
    "Customer",
    "Proposal & Quotation",
    "Amount",
    "Payable",
    "Revenue",
    "Payment Status",
    { label: "Action", align: "center" },
];

export default function AdminPaymentsPage() {
    const navigate = useNavigate();
    const [payments, setPayments] = useState<AdminPaymentListItem[]>([]);
    const [summary, setSummary] = useState<AdminPaymentSummary | null>(null);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(true);
    const [exportingPdf, setExportingPdf] = useState(false);
    const [exportingExcel, setExportingExcel] = useState(false);

    const debouncedSearch = useDebounce(search, 500);

        useEffect(() => {
        let cancelled = false;

        const fetchAdminPayments = async () => {
            setLoading(true);
            try {
                const data = await getAdminPayments({
                    page: currentPage,
                    limit: PAGE_SIZE,
                    search: debouncedSearch.trim() || undefined,
                    status:
                        statusFilter === "ALL"
                            ? undefined
                            : (statusFilter as AdminPayoutFilterStatus),
                    fromDate: fromDate || undefined,
                    toDate: toDate || undefined,
                });

                if (cancelled) return;

                setPayments(data.items);
                setSummary(data.summary);
                setTotalPages(data.pagination.totalPages);
            } catch (error) {
                if (!cancelled) {
                    handleApiError(error, "Failed to load payment records");
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        void fetchAdminPayments();

        return () => {
            cancelled = true;
        };
    }, [debouncedSearch, statusFilter, fromDate, toDate, currentPage]);

    const handleExportPdf = async () => {
        try {
            setExportingPdf(true);
            const blob = await exportAdminPaymentsPdf({
                search: debouncedSearch || undefined,
                status: statusFilter !== "ALL" ? (statusFilter as AdminPayoutFilterStatus) : undefined,
                fromDate: fromDate || undefined,
                toDate: toDate || undefined,
            });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = `Dealio-Admin-Payments-Report-${new Date().toISOString().slice(0, 10)}.pdf`;
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            handleApiError(error, "Failed to export payments PDF");
        } finally {
            setExportingPdf(false);
        }
    };

    const handleExportExcel = async () => {
        try {
            setExportingExcel(true);
            const blob = await exportAdminPaymentsExcel({
                search: debouncedSearch || undefined,
                status: statusFilter !== "ALL" ? (statusFilter as AdminPayoutFilterStatus) : undefined,
                fromDate: fromDate || undefined,
                toDate: toDate || undefined,
            });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");
            link.href = url;
            link.download = `Dealio-Admin-Payments-Report-${new Date().toISOString().slice(0, 10)}.xlsx`;
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            handleApiError(error, "Failed to export payments Excel");
        } finally {
            setExportingExcel(false);
        }
    };

    const handleSearchChange = (value: string) => {
        setSearch(value);
        setCurrentPage(1);
    };

    const handleStatusChange = (value: string) => {
        setStatusFilter(value);
        setCurrentPage(1);
    };

    const handleFromDateChange = (value: string) => {
        setFromDate(value);
        setCurrentPage(1);
    };

    const handleToDateChange = (value: string) => {
        setToDate(value);
        setCurrentPage(1);
    };

    const handleClearDates = () => {
        setFromDate("");
        setToDate("");
        setSearch("");
        setStatusFilter("ALL");
        setCurrentPage(1);
    };

    const isInitialLoading = loading && !summary;

    return (
        <div className="w-full space-y-6 pb-12 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl sm:text-[1.75rem] font-bold text-[#0F1D2F] tracking-tight leading-tight m-0">
                        Payment Management
                    </h1>
                    <p className="text-slate-500 text-sm sm:text-[0.9375rem] mt-1.5 m-0">
                        Monitor customer payments, enterprise payouts, and platform revenue.
                    </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                    <button
                        type="button"
                        onClick={handleExportPdf}
                        disabled={exportingPdf}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/90 text-xs sm:text-sm font-semibold text-slate-700 shadow-2xs transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {exportingPdf ? (
                            <Loader2 size={15} className="text-[#244673] animate-spin" />
                        ) : (
                            <FileDown size={15} className="text-[#244673]" />
                        )}
                        <span>{exportingPdf ? "Exporting..." : "Export PDF"}</span>
                    </button>
                    <button
                        type="button"
                        onClick={handleExportExcel}
                        disabled={exportingExcel}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200/90 text-xs sm:text-sm font-semibold text-slate-700 shadow-2xs transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {exportingExcel ? (
                            <Loader2 size={15} className="text-[#244673] animate-spin" />
                        ) : (
                            <FileSpreadsheet size={15} className="text-[#244673]" />
                        )}
                        <span>{exportingExcel ? "Exporting..." : "Export Excel"}</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 sm:p-5 flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#edf4fb] border border-[#dce8f5] flex items-center justify-center text-[#244673] shrink-0">
                        <IndianRupee size={20} />
                    </div>
                    <div className="min-w-0">
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                            Total Collected
                        </span>
                        {isInitialLoading ? (
                            <Loader2 size={18} className="animate-spin text-[#244673] mt-1.5" />
                        ) : (
                            <span className="block text-xl sm:text-2xl font-extrabold text-[#0F1D2F] mt-0.5 truncate">
                                {formatINR(summary?.totalCollected ?? 0)}
                            </span>
                        )}
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 sm:p-5 flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200/70 flex items-center justify-center text-emerald-600 shrink-0">
                        <CheckCircle2 size={20} />
                    </div>
                    <div className="min-w-0">
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                            Paid to Enterprises
                        </span>
                        {isInitialLoading ? (
                            <Loader2 size={18} className="animate-spin text-[#244673] mt-1.5" />
                        ) : (
                            <span className="block text-xl sm:text-2xl font-extrabold text-[#0F1D2F] mt-0.5 truncate">
                                {formatINR(summary?.paidToEnterprises ?? 0)}
                            </span>
                        )}
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 sm:p-5 flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-amber-50 border border-amber-200/70 flex items-center justify-center text-amber-600 shrink-0">
                        <Clock size={20} />
                    </div>
                    <div className="min-w-0">
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                            Pending Payouts
                        </span>
                        {isInitialLoading ? (
                            <Loader2 size={18} className="animate-spin text-[#244673] mt-1.5" />
                        ) : (
                            <span className="block text-xl sm:text-2xl font-extrabold text-[#0F1D2F] mt-0.5 truncate">
                                {formatINR(summary?.pendingPayouts ?? 0)}
                            </span>
                        )}
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 sm:p-5 flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#edf4fb] border border-[#dce8f5] flex items-center justify-center text-[#244673] shrink-0">
                        <Landmark size={20} />
                    </div>
                    <div className="min-w-0">
                        <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                            Platform Revenue
                        </span>
                        {isInitialLoading ? (
                            <Loader2 size={18} className="animate-spin text-[#244673] mt-1.5" />
                        ) : (
                            <span className="block text-xl sm:text-2xl font-extrabold text-[#0F1D2F] mt-0.5 truncate">
                                {formatINR(summary?.platformRevenue ?? 0)}
                            </span>
                        )}
                    </div>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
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
                            placeholder="Search customer, quotation, or proposal ID"
                            aria-label="Search payments"
                            className="w-full sm:w-[320px] md:w-[360px] h-10 pl-10 pr-3.5 bg-white border border-slate-200/90 rounded-lg text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#355982]/20 focus:border-[#355982] shadow-xs transition-colors [&::-webkit-search-cancel-button]:cursor-pointer"
                        />
                    </div>

                    <Select
                        value={statusFilter}
                        onChange={handleStatusChange}
                        aria-label="Filter by payment status"
                        className="w-full sm:w-40"
                        options={[
                            { label: "All Statuses", value: "ALL" },
                            { label: "Paid", value: "PAID" },
                            { label: "Pending", value: "PENDING" },
                        ]}
                    />
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                    <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-slate-500">From</span>
                        <input
                            type="date"
                            value={fromDate}
                            max={toDate || undefined}
                            onChange={(e) => handleFromDateChange(e.target.value)}
                            aria-label="From date"
                            className="h-10 px-3 bg-white border border-slate-200/90 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#355982]/20 focus:border-[#355982] shadow-xs transition-colors"
                        />
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-slate-500">To</span>
                        <input
                            type="date"
                            value={toDate}
                            min={fromDate || undefined}
                            onChange={(e) => handleToDateChange(e.target.value)}
                            aria-label="To date"
                            className="h-10 px-3 bg-white border border-slate-200/90 rounded-lg text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#355982]/20 focus:border-[#355982] shadow-xs transition-colors"
                        />
                    </div>

                    {(fromDate || toDate) && (
                        <button
                            type="button"
                            onClick={handleClearDates}
                            className="h-10 inline-flex items-center gap-1.5 px-3 rounded-lg bg-white hover:bg-slate-50 border border-slate-200/90 text-xs font-semibold text-slate-600 shadow-2xs transition-colors cursor-pointer"
                        >
                            <X size={14} />
                            <span>Clear</span>
                        </button>
                    )}
                </div>
            </div>

            <Table
                headers={TABLE_HEADERS}
                loading={loading}
                loadingRows={PAGE_SIZE}
                isEmpty={!loading && payments.length === 0}
                emptyTitle="No payment records found"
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
                    const isPaid = payment.payoutStatus === "PAID";

                    return (
                        <tr
                            key={payment.payoutId}
                            className="hover:bg-slate-50/70 transition-colors"
                        >
                            <td className="py-4 px-6 whitespace-nowrap">
                                <span className="block text-xs sm:text-sm font-semibold text-[#0F1D2F]">
                                    {payment.customerName}
                                </span>
                                <span className="block text-xs text-slate-500 mt-0.5">
                                    {payment.customerEmail}
                                </span>
                            </td>

                            <td className="py-4 px-6 whitespace-nowrap">
                                <span className="block text-xs sm:text-sm font-bold text-[#0F1D2F]">
                                    {payment.proposalCode}
                                </span>
                                <span className="block text-xs text-slate-500 mt-0.5">
                                    {payment.quotationCode}
                                </span>
                            </td>

                            <td className="py-4 px-6 whitespace-nowrap">
                                <span className="text-xs sm:text-sm font-bold text-[#0F1D2F]">
                                    {formatINR(payment.amount)}
                                </span>
                            </td>

                            <td className="py-4 px-6 whitespace-nowrap">
                                <span className="text-xs sm:text-sm font-bold text-slate-700">
                                    {formatINR(payment.enterprisePayable)}
                                </span>
                            </td>

                            <td className="py-4 px-6 whitespace-nowrap">
                                <p className="text-xs sm:text-sm font-bold text-emerald-600">
                                    {formatINR(payment.platformRevenue)}
                                </p>
                                <p className="text-[11px] font-medium text-slate-400 mt-0.5">
                                    {payment.commissionRate.toFixed(2)}%
                                </p>
                            </td>

                            <td className="py-4 px-6 whitespace-nowrap">
                                <span
                                    className={`block text-xs sm:text-sm font-semibold ${
                                        isPaid ? "text-emerald-600" : "text-amber-600"
                                    }`}
                                >
                                    {isPaid ? "Paid" : "Pending"}
                                </span>
                                {!isPaid && (
                                    <span
                                        className={`block text-[11px] font-medium mt-0.5 ${
                                            payment.isPayoutEligible ? "text-emerald-600" : "text-slate-400"
                                        }`}
                                    >
                                        {payment.isPayoutEligible ? "Eligible" : "Not Eligible"}
                                    </span>
                                )}
                            </td>

                            <td className="py-4 px-6 text-center whitespace-nowrap">
                                <button
                                    type="button"
                                    onClick={() => navigate(APP_ROUTES.ADMIN.PAYMENT_DETAILS_PATH(payment.paymentId))}
                                    className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-200/90 text-xs font-semibold text-slate-700 shadow-2xs transition-colors cursor-pointer"
                                >
                                    <Eye size={13} className="text-[#244673]" />
                                    <span>View Details</span>
                                </button>
                            </td>
                        </tr>
                    );
                })}
            </Table>
        </div>
    );
}
