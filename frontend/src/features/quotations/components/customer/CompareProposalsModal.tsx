import { CheckCircle2, MessageCircleMore, Sparkles, X } from "lucide-react";
import { formatINR } from "../../../payment/utils/formatCurrency";
import type {
  CustomerReceivedProposal,
  ProposalComparisonResult,
} from "../../types/customer-received-proposal.types";

interface CompareProposalsModalProps {
  isOpen: boolean;
  isLoading: boolean;
  result: ProposalComparisonResult | null;
  recommendedProposal: CustomerReceivedProposal | null;
  onClose: () => void;
  onViewDetails: (proposalId: string) => void;
  onAcceptProposal: (proposalId: string) => void;
}

export function CompareProposalsModal({
  isOpen,
  isLoading,
  result,
  recommendedProposal,
  onClose,
  onViewDetails,
  onAcceptProposal,
}: CompareProposalsModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="w-full max-w-2xl max-h-[90vh] rounded-2xl bg-white shadow-2xl flex flex-col overflow-hidden">
        <div className="bg-[#244673] text-white px-5 py-4 flex items-center justify-between shrink-0">
          <div>
            <h3 className="text-sm sm:text-base font-bold leading-tight">
              AI Proposal Comparison
            </h3>
            <p className="text-xs text-slate-200">
              Smart recommendation across all proposal details
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close comparison modal"
            className="p-1.5 rounded-lg hover:bg-white/15 transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="custom-scrollbar flex-1 overflow-y-auto p-5 sm:p-6">
          {isLoading ? (
            <div className="py-8 flex flex-col items-center text-center gap-4">
              <div className="relative w-14 h-14 rounded-2xl bg-[#244673]/10 flex items-center justify-center">
                <Sparkles size={26} className="text-[#244673] animate-pulse" />
              </div>
              <div className="space-y-1">
                <p className="text-sm sm:text-base font-semibold text-[#0F1D2F]">
                  Analyzing received proposals...
                </p>
                <p className="text-xs sm:text-sm text-slate-500">
                  Evaluating all proposal details and requirements
                </p>
              </div>
              <div className="w-full max-w-xs h-1.5 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full w-1/2 rounded-full bg-[#244673] animate-[indeterminateBar_1.5s_ease-in-out_infinite]" />
              </div>
            </div>
          ) : result && recommendedProposal ? (
            <div className="space-y-4">
              <div className="rounded-xl bg-emerald-50/80 border border-emerald-200 p-4 space-y-1.5">
                <div className="flex items-center gap-2 text-emerald-700 font-semibold text-xs sm:text-sm">
                  <Sparkles size={15} />
                  <span>AI Recommended Proposal</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {result.explanation}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-slate-500">Enterprise</p>
                    <p className="text-sm sm:text-base font-bold text-[#0F1D2F]">
                      {recommendedProposal.enterprise.name}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-medium text-slate-500">Total Amount</p>
                    <p className="text-sm sm:text-base font-extrabold text-emerald-600">
                      {formatINR(recommendedProposal.totalAmount)}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-200/80 text-xs sm:text-sm">
                  <div className="sm:col-span-2 min-w-0">
                    <p className="text-slate-500 text-xs">Item</p>
                    <p className="font-medium text-[#0F1D2F] truncate">
                      {recommendedProposal.itemName}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs">Quantity</p>
                    <p className="font-medium text-[#0F1D2F]">
                      {recommendedProposal.quantity}
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs">Unit Price</p>
                    <p className="font-medium text-[#0F1D2F]">
                      {formatINR(recommendedProposal.unitPrice)}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200/80 text-xs sm:text-sm">
                  <div>
                    <p className="text-slate-500 text-xs">Delivery Timeline</p>
                    <p className="font-medium text-[#0F1D2F]">
                      {recommendedProposal.deliveryTimeline}
                    </p>
                  </div>
                </div>
                {recommendedProposal.description && (
                  <div className="pt-2 border-t border-slate-200/80">
                    <p className="text-slate-500 text-xs mb-1">Description</p>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed line-clamp-2">
                      {recommendedProposal.description}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ) : null}
        </div>

        {!isLoading && result && recommendedProposal && (
          <div className="shrink-0 px-5 sm:px-6 py-4 bg-white border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={() => onViewDetails(recommendedProposal.id)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#edf4fb] hover:bg-[#e0effa] border border-[#b8d6f2] text-xs sm:text-sm font-semibold text-[#244673] transition-colors cursor-pointer"
            >
              <MessageCircleMore size={15} />
              Chat
            </button>
            <button
              type="button"
              onClick={() => onAcceptProposal(recommendedProposal.id)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#244673] hover:bg-[#1c375b] text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              <CheckCircle2 size={15} />
              Accept Proposal
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
