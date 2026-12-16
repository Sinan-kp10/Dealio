import { useEffect, useState } from "react";
import {CheckCircle2,Clock,FileDown,IndianRupee,Landmark,Loader2,Search} from "lucide-react";
import { Pagination } from "../../../components/common/pagination/Pagination";
import { Select } from "../../../components/common/select/Select";
import { Table } from "../../../components/common/table/Table";
import useDebounce from "../../../hook/useDebounce";
import { formatDate } from "../../../utils/dateFormatter";
import { handleApiError } from "../../../utils/errorHandler";
import { exportEnterpriseFinancialPdf, getEnterpriseFinancialOverview } from "../services/enterprise-payment.service";
import type {EnterpriseFinancialOverviewItem,EnterpriseFinancialOverviewSummary,EnterprisePayoutStatus,} from "../types/enterprise-payment.types";
import { formatINR } from "../utils/formatCurrency";

const PAGE_SIZE = 5;

const STATUS_OPTIONS = [
  { label: "All Statuses", value: "ALL" },
  { label: "Paid", value: "PAID" },
  { label: "Pending", value: "PENDING" },
];

export default function EnterpriseFinancialOverviewPage() {
  const [items, setItems] = useState<EnterpriseFinancialOverviewItem[]>([]);
  const [summary, setSummary] = useState<EnterpriseFinancialOverviewSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [exportingPdf, setExportingPdf] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const debouncedSearch = useDebounce(searchQuery, 400);

  useEffect(() => {
    let cancelled = false;

    const fetchOverview = async () => {
      setLoading(true);
      try {
        const data = await getEnterpriseFinancialOverview({
          page: currentPage,
          limit: PAGE_SIZE,
          search: debouncedSearch.trim() || undefined,
          status: statusFilter !== "ALL" ? (statusFilter as EnterprisePayoutStatus) : undefined,
        });

        if (!cancelled) {
          setItems(data.items);
          setSummary(data.summary);
          setTotalPages(data.pagination.totalPages);
        }
      } catch (error) {
        if (!cancelled) {
          handleApiError(error, "Failed to load financial overview");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchOverview();
    return () => {
      cancelled = true;
    };
  }, [currentPage, debouncedSearch, statusFilter]);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleStatusChange = (value: string) => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  const handleExportPdf = async () => {
    setExportingPdf(true);
    try {
      const blob = await exportEnterpriseFinancialPdf({
        search: debouncedSearch.trim() || undefined,
        status: statusFilter !== "ALL" ? (statusFilter as EnterprisePayoutStatus) : undefined,
      });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "financial-report.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      handleApiError(error, "Failed to export financial overview PDF");
    } finally {
      setExportingPdf(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#0F1D2F] tracking-tight">
            Financial Overview
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Monitor customer deal amounts, eligible receivables, and admin payout settlements.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportPdf}
          disabled={exportingPdf}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 disabled:opacity-60 border border-slate-200/90 text-[#0F1D2F] text-xs sm:text-sm font-semibold shadow-2xs transition-colors cursor-pointer self-start sm:self-auto"
        >
          {exportingPdf ? (
            <Loader2 size={16} className="animate-spin text-[#244673]" />
          ) : (
            <FileDown size={16} className="text-[#244673]" />
          )}
          <span>{exportingPdf ? "Exporting..." : "Export PDF"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-slate-100 text-[#244673] flex items-center justify-center shrink-0">
            <IndianRupee size={20} />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Total Deal Revenue
            </p>
            <p className="text-xl sm:text-2xl font-bold text-[#0F1D2F] mt-0.5 truncate">
              {loading ? (
                <Loader2 size={18} className="animate-spin text-slate-400 my-1" />
              ) : (
                formatINR(summary?.totalDealRevenue ?? 0)
              )}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle2 size={20} />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Received From Admin
            </p>
            <p className="text-xl sm:text-2xl font-bold text-[#0F1D2F] mt-0.5 truncate">
              {loading ? (
                <Loader2 size={18} className="animate-spin text-slate-400 my-1" />
              ) : (
                formatINR(summary?.receivedFromAdmin ?? 0)
              )}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <Clock size={20} />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Pending Payouts
            </p>
            <p className="text-xl sm:text-2xl font-bold text-[#0F1D2F] mt-0.5 truncate">
              {loading ? (
                <Loader2 size={18} className="animate-spin text-slate-400 my-1" />
              ) : (
                formatINR(summary?.pendingPayouts ?? 0)
              )}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-slate-100 text-[#244673] flex items-center justify-center shrink-0">
            <Landmark size={20} />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Eligible For Payout
            </p>
            <p className="text-xl sm:text-2xl font-bold text-[#0F1D2F] mt-0.5 truncate">
              {loading ? (
                <Loader2 size={18} className="animate-spin text-slate-400 my-1" />
              ) : (
                formatINR(summary?.eligibleForPayout ?? 0)
              )}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search customer, quotation, or proposal ID..."
            aria-label="Search financial transactions"
            className="w-full h-10 pl-10 pr-3.5 bg-white border border-slate-200/90 rounded-lg text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#355982]/20 focus:border-[#355982] shadow-2xs transition-colors"
          />
        </div>

        <div className="w-full sm:w-44">
          <Select
            value={statusFilter}
            onChange={handleStatusChange}
            options={STATUS_OPTIONS}
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
        <Table
          headers={[
            "Customer",
            "Proposal & Quotation",
            "Deal Amount",
            "Receivable",
            "Payout Status",
          ]}
          loading={loading}
          isEmpty={!loading && items.length === 0}
          emptyTitle="No financial records match your current search or filter."
          pagination={
            !loading && items.length > 0 ? (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            ) : undefined
          }
        >
            {items.map((item) => {
              const isPaid = item.payoutStatus === "PAID";

              return (
                <tr
                  key={item.payoutId}
                  className="hover:bg-slate-50/70 transition-colors"
                >
                  <td className="py-4 px-6 whitespace-nowrap text-xs sm:text-sm font-semibold text-[#0F1D2F]">
                    {item.customerName}
                  </td>

                  <td className="py-4 px-6 whitespace-nowrap">
                    <span className="block text-xs sm:text-sm font-semibold text-[#0F1D2F]">
                      {item.proposalCode}
                    </span>
                    <span className="block text-[11px] font-medium text-slate-400 mt-0.5">
                      {item.quotationCode}
                    </span>
                  </td>

                  <td className="py-4 px-6 whitespace-nowrap text-xs sm:text-sm font-semibold text-[#0F1D2F]">
                    {formatINR(item.dealAmount)}
                  </td>

                  <td className="py-4 px-6 whitespace-nowrap text-xs sm:text-sm font-semibold text-[#0F1D2F]">
                    {formatINR(item.receivable)}
                  </td>

                  <td className="py-4 px-6 whitespace-nowrap">
                    <span
                      className={`block text-xs sm:text-sm font-semibold ${
                        isPaid ? "text-emerald-600" : "text-amber-600"
                      }`}
                    >
                      {isPaid ? "Paid" : "Pending"}
                    </span>
                    {isPaid && item.payoutDate ? (
                      <span className="block text-[11px] font-medium text-slate-400 mt-0.5">
                        {formatDate(item.payoutDate)}
                      </span>
                    ) : (
                      !isPaid && (
                        <span className={`block text-[11px] font-medium mt-0.5 ${item.isPayoutEligible ? "text-emerald-600" : "text-slate-400"}`}>
                          {item.isPayoutEligible ? "Eligible" : "Not Eligible"}
                        </span>
                      )
                    )}
                  </td>
                </tr>
              );
            })}
          </Table>
      </div>
    </div>
  );
}
