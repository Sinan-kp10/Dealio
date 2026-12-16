import { useEffect, useState } from "react";
import { CheckCircle2, Clock, FileText, IndianRupee } from "lucide-react";
import { Select } from "../../../components/common/select/Select";
import { handleApiError } from "../../../utils/errorHandler";
import { formatCount } from "../../../utils/numberFormatter";
import { formatINR } from "../../payment/utils/formatCurrency";
import { getEnterpriseDashboard } from "../services/enterprise-dashboard.service";
import { EnterpriseDashboardSkeleton } from "../components/enterprise/EnterpriseDashboardSkeleton";
import { EnterpriseMonthlyRevenueChart } from "../components/enterprise/EnterpriseMonthlyRevenueChart";
import { EnterpriseProposalStatusChart } from "../components/enterprise/EnterpriseProposalStatusChart";
import { EnterpriseOpenQuotationsCard } from "../components/enterprise/EnterpriseOpenQuotationsCard";
import type { EnterpriseDashboardResponse } from "../types/enterprise-dashboard.types";

export default function EnterpriseDashboardPage() {
  const [selectedYear, setSelectedYear] = useState("ALL");
  const [data, setData] = useState<EnterpriseDashboardResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const fetchDashboard = async () => {
      setLoading(true);
      try {
        const res = await getEnterpriseDashboard(
          selectedYear === "ALL" ? undefined : Number(selectedYear)
        );
        if (!cancelled) {
          setData(res);
        }
      } catch (error) {
        if (!cancelled) {
          handleApiError(error, "Failed to load dashboard");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchDashboard();
    return () => {
      cancelled = true;
    };
  }, [selectedYear]);

  const yearOptions = [
    { label: "All Time", value: "ALL" },
    ...(data?.availableYears ?? [new Date().getFullYear()]).map((y) => ({
      label: String(y),
      value: String(y),
    })),
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-[1.75rem] font-bold text-[#0F1D2F] tracking-tight leading-tight m-0">
            Dashboard
          </h1>
          <p className="text-slate-500 text-sm sm:text-[0.9375rem] mt-1 m-0">
            Overview of your proposals, revenue, and open quotation requests.
          </p>
        </div>
        <div className="w-36">
          <Select
            value={selectedYear}
            onChange={setSelectedYear}
            options={yearOptions}
          />
        </div>
      </div>

      {loading || !data ? (
        <EnterpriseDashboardSkeleton />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <div className="rounded-2xl bg-emerald-50/90 border border-emerald-200 p-5 shadow-xs flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                  Total Revenue
                </p>
                <p className="text-2xl font-extrabold text-[#0F1D2F] mt-1 truncate">
                  {formatINR(data.summary.totalRevenue)}
                </p>
              </div>
              <div className="w-11 h-11 rounded-xl bg-white text-emerald-600 border border-emerald-200 flex items-center justify-center shrink-0">
                <IndianRupee size={20} />
              </div>
            </div>

            <div className="rounded-2xl bg-indigo-50/90 border border-indigo-200 p-5 shadow-xs flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                  Completed Proposals
                </p>
                <p className="text-2xl font-extrabold text-[#0F1D2F] mt-1 truncate">
                  {formatCount(data.summary.completedProposals)}
                </p>
              </div>
              <div className="w-11 h-11 rounded-xl bg-white text-indigo-600 border border-indigo-200 flex items-center justify-center shrink-0">
                <CheckCircle2 size={20} />
              </div>
            </div>

            <div className="rounded-2xl bg-sky-50/90 border border-sky-200 p-5 shadow-xs flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                  Proposals Submitted
                </p>
                <p className="text-2xl font-extrabold text-[#0F1D2F] mt-1 truncate">
                  {formatCount(data.summary.proposalsSubmitted)}
                </p>
              </div>
              <div className="w-11 h-11 rounded-xl bg-white text-sky-600 border border-sky-200 flex items-center justify-center shrink-0">
                <FileText size={20} />
              </div>
            </div>

            <div className="rounded-2xl bg-amber-50/90 border border-amber-200 p-5 shadow-xs flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                  Pending Payouts
                </p>
                <p className="text-2xl font-extrabold text-[#0F1D2F] mt-1 truncate">
                  {formatINR(data.summary.pendingPayouts)}
                </p>
              </div>
              <div className="w-11 h-11 rounded-xl bg-white text-amber-600 border border-amber-200 flex items-center justify-center shrink-0">
                <Clock size={20} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <EnterpriseMonthlyRevenueChart
              monthlyRevenue={data.monthlyRevenue}
              selectedYear={selectedYear}
              loading={loading}
            />
            <EnterpriseProposalStatusChart proposalStatus={data.proposalStatus} />
          </div>

          <EnterpriseOpenQuotationsCard openQuotations={data.openQuotations} />
        </>
      )}
    </div>
  );
}
