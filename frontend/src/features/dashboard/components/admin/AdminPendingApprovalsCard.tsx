import { Link } from "react-router-dom";
import { APP_ROUTES } from "../../../../constants/routes.constants";
import { formatDate } from "../../../../utils/dateFormatter";
import type { AdminPendingApproval } from "../../types/admin-dashboard.types";

interface AdminPendingApprovalsCardProps {
  pendingApprovals: AdminPendingApproval[];
}

export function AdminPendingApprovalsCard({pendingApprovals}: AdminPendingApprovalsCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-[#0F1D2F]">
            Pending Enterprise Approvals
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Enterprises awaiting KYC & bank verification
          </p>
        </div>
        <Link
          to={APP_ROUTES.ADMIN.ENTERPRISE_APPROVALS}
          className="text-xs font-semibold text-[#244673] hover:underline"
        >
          View all
        </Link>
      </div>

      {pendingApprovals.length === 0 ? (
        <div className="py-10 text-center text-sm text-slate-400">
          No pending enterprise approvals
        </div>
      ) : (
        <div className="space-y-3">
          {pendingApprovals.map((item) => (
            <div
              key={item.id}
              className="group rounded-xl bg-gradient-to-r from-[#244673]/[0.07] via-slate-50/90 to-white border border-slate-200/90 border-l-4 border-l-[#244673] px-4 sm:px-5 py-3.5 shadow-2xs hover:shadow-sm hover:from-[#244673]/[0.12] hover:via-blue-50/40 hover:border-[#244673]/40 transition-all flex items-center justify-between gap-4"
            >
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#0F1D2F] truncate">
                  {item.companyName}
                </p>
                <p className="text-xs text-slate-500 truncate mt-0.5">
                  {formatDate(item.submittedAt)}
                </p>
              </div>

              <Link
                to={`/admin/enterprise-approvals/${item.id}`}
                className="inline-flex items-center text-xs sm:text-sm font-semibold text-[#244673] hover:underline shrink-0"
              >
                Review
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
