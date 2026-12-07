import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { IndianRupee, Loader2 } from "lucide-react";
import { formatINR } from "../../../payment/utils/formatCurrency";
import type { EnterpriseMonthlyRevenue } from "../../types/enterprise-dashboard.types";

interface EnterpriseMonthlyRevenueChartProps {
  monthlyRevenue: EnterpriseMonthlyRevenue[];
  selectedYear: string;
  loading: boolean;
}

export function EnterpriseMonthlyRevenueChart({monthlyRevenue,selectedYear,loading,}: EnterpriseMonthlyRevenueChartProps) {
  const displayYear = selectedYear === "ALL" ? String(new Date().getFullYear()) : selectedYear;

  const hasRevenueData = monthlyRevenue.some((d) => d.proposalAmount > 0 || d.customerPaid > 0);

  return (
    <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
        <div>
          <h2 className="text-base font-bold text-[#0F1D2F]">
            Monthly Revenue
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            January to December proposal amount vs customer paid
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs font-medium text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#244673]" />
            Proposal Amount
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            Customer Paid
          </span>
        </div>
      </div>

      <div className="h-72 w-full [&_*]:focus:outline-none">
        {loading ? (
          <div className="h-full flex items-center justify-center">
            <Loader2 size={24} className="animate-spin text-[#244673]" />
          </div>
        ) : !hasRevenueData ? (
          <div className="h-full flex flex-col items-center justify-center text-center px-4">
            <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center mb-2.5">
              <IndianRupee size={20} />
            </div>
            <p className="text-sm font-semibold text-[#0F1D2F]">
              No revenue generated in {displayYear}
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Proposal amounts and customer payments will appear here once deals are active.
            </p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={monthlyRevenue}
              margin={{ top: 10, right: 12, left: -8, bottom: 0 }}
            >
              <defs>
                <linearGradient id="entProposalGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#244673" stopOpacity={0.22} />
                  <stop offset="95%" stopColor="#244673" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="entPaidGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#64748B", fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#64748B", fontSize: 12 }}
                tickFormatter={(val) => `₹${Math.round(val / 1000)}k`}
              />
              <Tooltip
                formatter={(value) => formatINR(Number(value ?? 0))}
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid #E2E8F0",
                  boxShadow: "0 4px 12px rgba(15, 29, 47, 0.08)",
                  fontSize: "12px",
                }}
              />
              <Area
                type="monotone"
                dataKey="proposalAmount"
                name="Proposal Amount"
                stroke="#244673"
                strokeWidth={2.5}
                fill="url(#entProposalGrad)"
              />
              <Area
                type="monotone"
                dataKey="customerPaid"
                name="Customer Paid"
                stroke="#10B981"
                strokeWidth={2.5}
                fill="url(#entPaidGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
