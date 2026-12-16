import { formatCount } from "../../../../utils/numberFormatter";
import { formatINR } from "../../../payment/utils/formatCurrency";
import type { AdminTopEnterprise } from "../../types/admin-dashboard.types";

interface AdminTopEnterprisesCardProps {
  topEnterprises: AdminTopEnterprise[];
}

export function AdminTopEnterprisesCard({topEnterprises}: AdminTopEnterprisesCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-4">
      <div>
        <h2 className="text-base font-bold text-[#0F1D2F]">
          Top Enterprises by Revenue
        </h2>
        <p className="text-xs text-slate-400 mt-0.5">
          Highest revenue generating enterprises
        </p>
      </div>

      {topEnterprises.length === 0 ? (
        <div className="py-10 text-center text-sm text-slate-400">
          No enterprise revenue data yet
        </div>
      ) : (
        <div className="space-y-3">
          {topEnterprises.map((ent) => (
            <div
              key={ent.rank}
              className="rounded-xl bg-gradient-to-r from-[#244673]/[0.06] via-slate-50/90 to-white border border-slate-200/90 px-4 sm:px-5 py-3 flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-7 h-7 rounded-lg bg-[#244673] text-white text-xs font-bold flex items-center justify-center shrink-0">
                  #{ent.rank}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#0F1D2F] truncate">
                    {ent.name}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {formatCount(ent.deals)} completed deals
                  </p>
                </div>
              </div>
              <span className="text-sm font-extrabold text-emerald-600 whitespace-nowrap">
                {formatINR(ent.revenue)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
