import {Bar,BarChart,CartesianGrid,ResponsiveContainer,Tooltip,XAxis,YAxis,} from "recharts";
import { Loader2 } from "lucide-react";
import { Select } from "../../../../components/common/select/Select";
import { formatINR } from "../../../payment/utils/formatCurrency";
import type { EnterpriseMonthlyRevenue } from "../../types/enterprise-dashboard.types";

interface EnterpriseMonthlyRevenueChartProps {
  monthlyRevenue: EnterpriseMonthlyRevenue[];
  availableYears: number[];
  selectedYear: string;
  onYearChange: (year: string) => void;
  loading: boolean;
}

export function EnterpriseMonthlyRevenueChart({monthlyRevenue,availableYears,selectedYear,onYearChange,loading,}: EnterpriseMonthlyRevenueChartProps) {
  const yearOptions = availableYears.map((y) => ({
    label: String(y),
    value: String(y),
  }));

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

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-3 text-xs font-medium text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#244673]" />
              Proposal Amount
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              Customer Paid
            </span>
          </div>

          <div className="w-28">
            <Select
              value={selectedYear}
              onChange={onYearChange}
              options={yearOptions}
            />
          </div>
        </div>
      </div>

      <div className="h-72 w-full [&_*]:focus:outline-none">
        {loading ? (
          <div className="h-full flex items-center justify-center">
            <Loader2 size={24} className="animate-spin text-[#244673]" />
          </div>
        ) : !hasRevenueData ? (
          <div className="h-full flex flex-col items-center justify-center text-center px-4">
            <p className="text-sm font-semibold text-[#0F1D2F]">
              No revenue generated in {selectedYear}
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Proposal amounts and customer payments will appear here once deals are active.
            </p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={monthlyRevenue}
              margin={{ top: 10, right: 8, left: -8, bottom: 0 }}
            >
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
                cursor={{ fill: "#F1F5F9" }}
                formatter={(value) => formatINR(Number(value ?? 0))}
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid #E2E8F0",
                  boxShadow: "0 4px 12px rgba(15, 29, 47, 0.08)",
                  fontSize: "12px",
                }}
              />
              <Bar
                dataKey="proposalAmount"
                name="Proposal Amount"
                fill="#244673"
                radius={[5, 5, 0, 0]}
                maxBarSize={18}
              />
              <Bar
                dataKey="customerPaid"
                name="Customer Paid"
                fill="#10B981"
                radius={[5, 5, 0, 0]}
                maxBarSize={18}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
