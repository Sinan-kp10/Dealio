import { Link } from "react-router-dom";
import { APP_ROUTES } from "../../../../constants/routes.constants";
import { formatDate } from "../../../../utils/dateFormatter";
import type { EnterpriseOpenQuotation } from "../../types/enterprise-dashboard.types";

interface EnterpriseOpenQuotationsCardProps {
  openQuotations: EnterpriseOpenQuotation[];
}

export function EnterpriseOpenQuotationsCard({openQuotations}: EnterpriseOpenQuotationsCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-[#0F1D2F]">
            Open Quotation Requests
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Latest customer requests ready for your proposal
          </p>
        </div>
        <Link
          to={APP_ROUTES.ENTERPRISE.QUOTATIONS}
          className="text-xs font-semibold text-[#244673] hover:underline"
        >
          View all
        </Link>
      </div>

      {openQuotations.length === 0 ? (
        <div className="py-10 text-center text-sm text-slate-400">
          No open quotation requests right now
        </div>
      ) : (
        <div className="space-y-3">
          {openQuotations.map((item) => (
            <div
              key={item.id}
              className="group relative rounded-xl bg-gradient-to-r from-[#244673]/[0.07] via-slate-50/90 to-white border border-slate-200/90 border-l-4 border-l-[#244673] px-4 sm:px-6 py-3.5 shadow-2xs hover:shadow-sm hover:from-[#244673]/[0.12] hover:via-blue-50/40 hover:border-[#244673]/40 transition-all grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 items-center gap-2 sm:gap-4"
            >
              <div className="lg:col-span-4 min-w-0">
                <p className="text-sm font-bold text-[#0F1D2F] truncate">
                  {item.productName}
                </p>
              </div>

              <div className="lg:col-span-3">
                <span className="text-xs sm:text-sm font-semibold text-slate-700">
                  {item.quotationCode}
                </span>
              </div>

              <div className="lg:col-span-2">
                <span className="text-xs sm:text-sm font-medium text-slate-700">
                  {item.quantity} Units
                </span>
              </div>

              <div className="lg:col-span-2">
                <span className="text-xs sm:text-sm font-medium text-slate-600">
                  {formatDate(item.requestedDate)}
                </span>
              </div>

              <div className="lg:col-span-1 lg:text-right">
                <Link
                  to={`/enterprise/quotations/${item.id}`}
                  className="inline-flex items-center text-xs sm:text-sm font-semibold text-[#244673] hover:underline"
                >
                  View
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
