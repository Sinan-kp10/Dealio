import {Area,AreaChart,CartesianGrid,ResponsiveContainer,Tooltip,XAxis,YAxis} from "recharts";
import { IndianRupee } from "lucide-react";
import { formatINR } from "../../../payment/utils/formatCurrency";
import type { AdminMonthlyRevenue } from "../../types/admin-dashboard.types";

interface AdminMonthlyRevenueChartProps {
  monthlyRevenue: AdminMonthlyRevenue[];
  selectedYear: string;
}

export function AdminMonthlyRevenueChart({monthlyRevenue,selectedYear}: AdminMonthlyRevenueChartProps) {
  const displayYear =  selectedYear === "ALL" ? String(new Date().getFullYear()) : selectedYear;
  const hasRevenueData = monthlyRevenue.some((d) => d.revenue > 0);

  return (
    <div className="xl:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs">
      <div className="mb-5">
        <h2 className="text-base font-bold text-[#0F1D2F]">
          Monthly Platform Revenue
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          January to December commission revenue earned
        </p>
      </div>

      <div className="h-72 w-full [&_*]:focus:outline-none">
        {!hasRevenueData ? (
          <div className="h-full flex flex-col items-center justify-center text-center px-4">
            <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-400 flex items-center justify-center mb-2.5">
              <IndianRupee size={20} />
            </div>
            <p className="text-sm font-semibold text-[#0F1D2F]">
              No platform revenue in {displayYear}
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Commission revenue will appear here once deals are paid.
            </p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={monthlyRevenue}
              margin={{ top: 10, right: 12, left: -8, bottom: 0 }}
            >
              <defs>
                <linearGradient id="adminRevGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.28} />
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
                dataKey="revenue"
                name="Platform Revenue"
                stroke="#10B981"
                strokeWidth={2.5}
                fill="url(#adminRevGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
