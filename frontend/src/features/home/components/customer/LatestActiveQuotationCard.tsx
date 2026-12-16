import { useState, useEffect } from "react";
import { Eye, ArrowRight, Check, MessageCircleMore, CreditCard } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { APP_ROUTES } from "../../../../constants/routes.constants";
import { StatusBadge } from "../../../../components/common/badge/StatusBadge";
import { formatDate } from "../../../../utils/dateFormatter";
import type { CustomerRecentQuotationItem } from "../../types/customer/customer-home.types";

interface LatestActiveQuotationCardProps {
  quotation: CustomerRecentQuotationItem;
}

export function LatestActiveQuotationCard({ quotation }: LatestActiveQuotationCardProps) {
  const navigate = useNavigate();

  const isProposalReceived = quotation.status === "PROPOSAL_RECEIVED";
  const isAccepted = quotation.status === "ACCEPTED";
  const isPaid = quotation.status === "PAID";
  const isCompleted = quotation.status === "COMPLETED";

  const showChat = (isAccepted || isPaid) && Boolean(quotation.acceptedEnterpriseId);
  const showProceedToPay = isAccepted;

  const step1Done = true;
  const step2Done = isProposalReceived || isAccepted || isPaid || isCompleted;
  const step3Done = isAccepted || isPaid || isCompleted;
  const step4Done = isPaid || isCompleted;
  const step5Done = isCompleted;

  const targetProgress = isCompleted
    ? 100
    : isPaid
    ? 87.5
    : isAccepted
    ? 62.5
    : isProposalReceived
    ? 37.5
    : 12.5;

  const [progressWidth, setProgressWidth] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProgressWidth(targetProgress);
    }, 50);
    return () => clearTimeout(timer);
  }, [targetProgress]);

  const steps = [
    {
      title: "Request Created",
      mobileTitle: "Created",
      subtitle: formatDate(quotation.createdAt) || "Sent to verified sellers",
      isDone: step1Done,
    },
    {
      title: "Proposal Received",
      mobileTitle: "Received",
      subtitle: isProposalReceived
        ? "Proposals Available"
        : isAccepted || isPaid || isCompleted
        ? "Proposal Accepted"
        : "Awaiting Proposals",
      isDone: step2Done,
    },
    {
      title: "Proposal Accepted",
      mobileTitle: "Accepted",
      subtitle: isAccepted || isPaid || isCompleted ? "Proposal accepted" : "Accept a proposal",
      isDone: step3Done,
    },
    {
      title: "Paid",
      mobileTitle: "Paid",
      subtitle: isCompleted
        ? "Payment confirmed"
        : isPaid
        ? "Payment in progress"
        : "Lock deal & pay",
      isDone: step4Done,
    },
    {
      title: "Completed",
      mobileTitle: "Completed",
      subtitle: isCompleted ? "Request completed" : "Close the Request",
      isDone: step5Done,
    },
  ];

  return (
    <section className="space-y-3.5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
        <h2 className="text-lg sm:text-xl font-bold text-[#0e2238] tracking-tight m-0">
          Latest Active Quotation
        </h2>
        <span className="text-xs sm:text-sm text-slate-500 font-normal">
          Tracking your current active quotation request
        </span>
      </div>

      <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 p-5 sm:p-7 shadow-[0_1px_3px_rgba(0,0,0,0.02)] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-3">
              <h3 className="text-lg sm:text-xl font-extrabold text-[#0e2238] tracking-tight m-0">
                {quotation.productName}
              </h3>
              <StatusBadge status={quotation.status} />
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 mt-1.5 font-normal">
              <span>Requested: {formatDate(quotation.createdAt)}</span>
              <span>•</span>
              <span>Qty: {String(quotation.quantity).padStart(2, "0")} Units</span>
              <span>•</span>
              <span className="uppercase">{quotation.category.name}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start sm:self-center shrink-0">
            <button
              type="button"
              onClick={() => navigate(APP_ROUTES.CUSTOMER.QUOTATION_DETAILS_PATH(quotation.id))}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs font-semibold text-[#1d4d7c] bg-[#edf5fd] hover:bg-[#e2f0fc] border border-[#b8d6f2] hover:border-[#9ec4ec] rounded-xl transition-all cursor-pointer shadow-2xs active:scale-[0.98]"
            >
              <Eye size={13.5} className="text-[#2b6cb0] shrink-0" />
              <span>View Details</span>
            </button>

            {showChat && (
              <button
                type="button"
                onClick={() => navigate(`${APP_ROUTES.CUSTOMER.CHAT}?targetId=${quotation.acceptedEnterpriseId}`)}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs font-semibold text-[#1d4d7c] bg-[#edf5fd] hover:bg-[#e2f0fc] border border-[#b8d6f2] hover:border-[#9ec4ec] rounded-xl transition-all cursor-pointer shadow-2xs active:scale-[0.98]"
              >
                <MessageCircleMore size={13.5} className="text-[#2b6cb0] shrink-0" />
                <span>Chat with Seller</span>
              </button>
            )}

            {showProceedToPay && (
              <button
                type="button"
                onClick={() => navigate(APP_ROUTES.CUSTOMER.CHECKOUT_PATH(quotation.id))}
                className="relative group overflow-hidden inline-flex items-center justify-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-[13px] font-bold text-white bg-gradient-to-r from-[#2c4f75] via-[#3d6b9d] to-[#2c4f75] hover:from-[#244365] hover:via-[#335c89] hover:to-[#244365] border border-white/25 rounded-xl transition-all duration-200 cursor-pointer shadow-[0_4px_14px_rgba(53,89,130,0.28),inset_0_1px_0_rgba(255,255,255,0.25)] hover:shadow-[0_6px_20px_rgba(53,89,130,0.38),inset_0_1px_0_rgba(255,255,255,0.35)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]"
              >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/15 to-transparent animate-shimmer pointer-events-none" />
                <CreditCard size={14} className="text-sky-200 shrink-0 drop-shadow-xs" />
                <span className="tracking-wide">Proceed to Payment</span>
                <ArrowRight size={14} className="text-sky-200/90 shrink-0 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
            )}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0e2238]">
            <span>Purchase Progress Tracker</span>
          </div>

          <div className="w-full py-2">
            <div className="relative flex items-center justify-between w-full">
              <div className="absolute top-1/2 -translate-y-1/2 left-3.5 right-3.5 sm:left-4 sm:right-4 h-[3px] bg-slate-200 rounded-full pointer-events-none overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-1000 ease-out bg-emerald-600"
                  style={{ width: `${progressWidth}%` }}
                />
              </div>

              {steps.map((step, index) => (
                <div
                  key={step.title}
                  className={`relative z-10 shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-bold text-xs shadow-xs transition-colors ${
                    step.isDone
                      ? "bg-emerald-600 text-white ring-4 ring-emerald-50"
                      : "bg-white border-2 border-slate-300 text-slate-400"
                  }`}
                >
                  {step.isDone ? <Check size={15} strokeWidth={3} /> : index + 1}
                </div>
              ))}
            </div>

            <div className="flex justify-between w-full mt-3">
              {steps.map((step, index) => {
                const isFirst = index === 0;
                const isLast = index === steps.length - 1;
                const alignClass = isFirst
                  ? "text-left"
                  : isLast
                  ? "text-right"
                  : "text-center";
                const widthClass = isFirst || isLast ? "w-[18%] md:w-[12.5%]" : "w-[21%] md:w-[25%]";

                return (
                  <div key={step.title} className={`${widthClass} ${alignClass} min-w-0 overflow-visible`}>
                    <p
                      className={`text-[10px] md:text-xs font-bold leading-tight m-0 ${
                        step.isDone ? "text-[#0e2238]" : "text-slate-500"
                      }`}
                    >
                      <span className="md:hidden">{step.mobileTitle}</span>
                      <span className="hidden md:inline">
                        {index + 1}. {step.title}
                      </span>
                    </p>
                    <p className="text-[10px] md:text-[11px] text-slate-400 mt-1 m-0 leading-tight hidden md:block">
                      {step.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LatestActiveQuotationCard;
