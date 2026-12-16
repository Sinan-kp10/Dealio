import { ArrowLeft, ReceiptText, RotateCcw } from "lucide-react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { APP_ROUTES } from "../../../constants/routes.constants";
import { PaymentFailedAnimation } from "../components/PaymentFailedAnimation";
import type { FailPaymentResponse } from "../types/payment.types";
import { formatINR } from "../utils/formatCurrency";

export default function PaymentFailedPage() {
    const location = useLocation();
    const payment = (location.state as FailPaymentResponse | null) ?? null;

    if (!payment) {
        return <Navigate to={APP_ROUTES.CUSTOMER.HOME} replace />;
    }

    return (
        <div className="w-full flex items-center justify-center py-2 sm:py-4">
            <div className="w-full max-w-lg bg-white rounded-2xl border border-slate-200/80 shadow-[0_14px_36px_-14px_rgba(15,29,47,0.08)] p-5 sm:p-7 space-y-5">
                <div className="flex flex-col items-center text-center space-y-3">
                    <PaymentFailedAnimation />

                    <div className="space-y-1">
                        <h1 className="text-xl sm:text-2xl font-extrabold text-red-600 tracking-tight m-0">
                            Payment Failed
                        </h1>
                        <p className="text-xs sm:text-sm text-slate-500 m-0">
                            Your payment could not be completed. Your proposal is still active to retry.
                        </p>
                    </div>

                    <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block">
                            Attempted Amount
                        </span>
                        <span className="text-2xl sm:text-3xl font-extrabold text-[#0F1D2F] tracking-tight">
                            {formatINR(payment.amount)}
                        </span>
                    </div>
                </div>

                <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/80 p-3.5 sm:p-4 space-y-2 text-xs sm:text-sm">
                    <div className="flex items-center gap-2 pb-2 border-b border-slate-200/70 text-[#244673]">
                        <ReceiptText size={14} />
                        <span className="text-[11px] font-bold uppercase tracking-wider">
                            Reference Details
                        </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                        <span className="text-slate-500">Transaction ID</span>
                        <span className="font-bold text-[#0F1D2F] font-mono text-xs sm:text-sm">
                            {payment.transactionCode}
                        </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                        <span className="text-slate-500">Quotation ID</span>
                        <span className="font-semibold text-slate-800 font-mono text-xs sm:text-sm">
                            {payment.quotationCode}
                        </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                        <span className="text-slate-500">Proposal ID</span>
                        <span className="font-semibold text-slate-800 font-mono text-xs sm:text-sm">
                            {payment.proposalCode}
                        </span>
                    </div>
                </div>

                <div className="flex flex-col-reverse sm:flex-row items-center gap-2.5">
                    <Link
                        to={`/customer/quotations/${payment.quotationId}`}
                        className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-[#1d4d7c] bg-[#edf5fd] hover:bg-[#e2f0fc] border border-[#b8d6f2] hover:border-[#9ec4ec] text-sm font-semibold transition-all shadow-2xs no-underline"
                    >
                        <ArrowLeft size={16} />
                        <span>Back to Quotation</span>
                    </Link>

                    <Link
                        to={`/customer/checkout/${payment.quotationId}`}
                        className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#244673] hover:bg-[#1b3659] text-white text-sm font-semibold shadow-sm hover:shadow-md transition-all no-underline"
                    >
                        <RotateCcw size={16} />
                        <span>Retry Payment</span>
                    </Link>
                </div>
            </div>
        </div>
    );
}
