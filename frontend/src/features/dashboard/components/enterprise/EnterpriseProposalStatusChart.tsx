import { Link } from "react-router-dom";
import { APP_ROUTES } from "../../../../constants/routes.constants";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { formatCount } from "../../../../utils/numberFormatter";
import type { EnterpriseProposalStatus } from "../../types/enterprise-dashboard.types";

interface EnterpriseProposalStatusChartProps {
  proposalStatus: EnterpriseProposalStatus;
}

export function EnterpriseProposalStatusChart({ proposalStatus}: EnterpriseProposalStatusChartProps) {
  const proposalStatusData = [
    { name: "Completed", value: proposalStatus.completed, color: "#10B981" },
    { name: "Accepted", value: proposalStatus.accepted, color: "#244673" },
    { name: "Pending", value: proposalStatus.pending, color: "#F59E0B" },
    { name: "Rejected", value: proposalStatus.rejected, color: "#EF4444" },
  ];
  const hasProposalData = proposalStatusData.some((d) => d.value > 0);

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs flex flex-col">
      <div>
        <h2 className="text-base font-bold text-[#0F1D2F]">
          Proposal Status
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          Distribution of submitted proposals
        </p>
      </div>

      <div className="h-52 w-full my-auto [&_*]:focus:outline-none">
        {!hasProposalData ? (
          <div className="h-full flex flex-col items-center justify-center text-center px-4">
            <p className="text-sm font-semibold text-[#0F1D2F]">
              No proposals submitted yet
            </p>
            <p className="text-xs text-slate-400 mt-1 mb-3">
              Submit a proposal to see your status breakdown.
            </p>
            <Link
              to={APP_ROUTES.ENTERPRISE.QUOTATIONS}
              className="inline-flex items-center px-3.5 py-1.5 rounded-lg bg-[#244673] hover:bg-[#1c375b] text-white text-xs font-semibold transition-colors"
            >
              Browse Quotations
            </Link>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={proposalStatusData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={76}
                paddingAngle={3}
              >
                {proposalStatusData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  borderRadius: "12px",
                  border: "1px solid #E2E8F0",
                  fontSize: "12px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-slate-100">
        {proposalStatusData.map((item) => (
          <div key={item.name} className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 text-slate-600 truncate">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: item.color }}
              />
              {item.name}
            </span>
            <span className="font-bold text-[#0F1D2F]">
              {formatCount(item.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
