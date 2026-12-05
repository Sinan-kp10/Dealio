import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Check, CheckCircle2, Clock, Copy, ExternalLink, Eye, EyeOff, Percent, Receipt, ShieldCheck, User,} from "lucide-react";
import { BANK_ACCOUNT_TYPE_LABELS, type BankAccountType } from "../../../constants/enterprise.constants";
import { useCopyToClipboard } from "../../../hook/useCopyToClipboard";
import { formatDate } from "../../../utils/dateFormatter";
import { handleApiError } from "../../../utils/errorHandler";
import { maskAccountNumber } from "../../../utils/maskAccountNumber";
import { AdminPaymentDetailsSkeleton } from "../components/AdminPaymentDetailsSkeleton";
import { RecordPayoutModal } from "../components/RecordPayoutModal";
import { getAdminPaymentDetails } from "../services/admin-payment.service";
import type { AdminPaymentDetails } from "../types/admin-payment-details.types";
import { formatINR } from "../utils/formatCurrency";

export default function AdminPaymentDetailsPage() {
    const { paymentId } = useParams<{ paymentId: string }>();
    const navigate = useNavigate();

    const [payment, setPayment] = useState<AdminPaymentDetails | null>(null);
    const [loading, setLoading] = useState(true);
    const [showAccountNumber, setShowAccountNumber] = useState(false);
    const [recordModalOpen, setRecordModalOpen] = useState(false);
    const [refreshKey, setRefreshKey] = useState(0);
    const { copiedField, copyToClipboard } = useCopyToClipboard();

    useEffect(() => {
        if (!paymentId) return;

        const fetchDetails = async () => {
            try {
                setLoading(true);
                const data = await getAdminPaymentDetails(paymentId);
                setPayment(data);
            } catch (error) {
                handleApiError(error, "Failed to load payment details");
                navigate("/admin/payments", { replace: true });
            } finally {
                setLoading(false);
            }
        };

        fetchDetails();
    }, [paymentId, navigate, refreshKey]);

    if (loading || !payment) {
        return <AdminPaymentDetailsSkeleton />;
    }

    const isPaid = payment.payout.status === "PAID";
    const netPayableFormatted = formatINR(payment.financials.enterprisePayable);

    return (
        <div className="w-full space-y-5 pb-12">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <button
                    type="button"
                    onClick={() => navigate("/admin/payments")}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#244673] transition-colors cursor-pointer self-start"
                >
                    <ArrowLeft size={16} />
                    <span>Back to Payment Distribution</span>
                </button>

                {!isPaid && (
                    <button
                        type="button"
                        onClick={() => setRecordModalOpen(true)}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#244673] hover:bg-[#1d395e] text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors cursor-pointer self-start sm:self-auto"
                    >
                        <span>Record Payout ({netPayableFormatted})</span>
                    </button>
                )}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
                    <div className="px-5 py-4 border-b border-slate-100 flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 min-w-0">
                            <div className="w-9 h-9 rounded-lg bg-[#edf4fb] text-[#244673] flex items-center justify-center shrink-0">
                                <User size={18} />
                            </div>
                            <div className="min-w-0">
                                <h2 className="text-sm sm:text-base font-bold text-[#0e2238] truncate">
                                    Customer &amp; Payment Information
                                </h2>
                                <p className="text-xs text-slate-500 mt-0.5">
                                    Transaction, quotation, and proposal references for this payment.
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => navigate(`/admin/customers/${payment.customerId}`)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#dce8f5] bg-[#edf4fb] hover:bg-[#e1edf8] text-xs font-semibold text-[#244673] transition-colors cursor-pointer shrink-0"
                        >
                            <span>View Profile</span>
                            <ExternalLink size={12} />
                        </button>
                    </div>

                    <div className="p-5">
                        <div className="rounded-xl border border-slate-200/80 overflow-hidden divide-y divide-slate-100">
                            <div className="px-4 py-3.5 flex items-center justify-between gap-4 bg-white">
                                <span className="text-xs sm:text-sm font-semibold text-slate-600">
                                    Payment ID
                                </span>
                                <span className="text-sm font-semibold text-[#0e2238] text-right break-all">
                                    {payment.transactionCode}
                                </span>
                            </div>

                            <div className="px-4 py-3.5 flex items-center justify-between gap-4 bg-white">
                                <span className="text-xs sm:text-sm font-semibold text-slate-600">
                                    Payment Date
                                </span>
                                <span className="text-sm font-semibold text-[#0e2238] text-right">
                                    {formatDate(payment.paidAt)}
                                </span>
                            </div>

                            <div className="px-4 py-3.5 flex items-center justify-between gap-4 bg-white">
                                <span className="text-xs sm:text-sm font-semibold text-slate-600">
                                    Quotation ID
                                </span>
                                <span className="text-sm font-semibold text-[#0e2238] text-right">
                                    {payment.quotationCode}
                                </span>
                            </div>

                            <div className="px-4 py-3.5 flex items-center justify-between gap-4 bg-white">
                                <span className="text-xs sm:text-sm font-semibold text-slate-600">
                                    Proposal ID
                                </span>
                                <span className="text-sm font-semibold text-[#0e2238] text-right">
                                    {payment.proposalCode}
                                </span>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
                    <div className="px-5 py-4 border-b border-slate-100 flex items-start gap-3">
                        <div className="w-9 h-9 rounded-lg bg-[#edf4fb] text-[#244673] flex items-center justify-center shrink-0">
                            <Percent size={18} />
                        </div>
                        <div className="min-w-0">
                            <h2 className="text-sm sm:text-base font-bold text-[#0e2238]">
                                Financial Breakdown
                            </h2>
                            <p className="text-xs text-slate-500 mt-0.5">
                                Customer payment, platform commission, and net enterprise share.
                            </p>
                        </div>
                    </div>

                    <div className="p-5">
                        <div className="rounded-xl border border-slate-200/80 overflow-hidden divide-y divide-slate-100">
                            <div className="px-4 py-3.5 flex items-center justify-between gap-4 bg-white">
                                <div className="min-w-0">
                                    <p className="text-sm font-semibold text-[#0e2238]">
                                        Customer Payment Received
                                    </p>
                                    <p className="text-xs text-slate-500 mt-0.5">
                                        Full settlement through Dealio payment gateway
                                    </p>
                                </div>
                                <span className="text-sm sm:text-base font-bold text-[#0e2238] shrink-0">
                                    {formatINR(payment.financials.amountReceived)}
                                </span>
                            </div>

                            <div className="px-4 py-3.5 flex items-center justify-between gap-4 bg-indigo-50/40">
                                <div className="min-w-0">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <p className="text-sm font-semibold text-[#0e2238]">
                                            Dealio Platform Commission
                                        </p>
                                        <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold bg-indigo-100 text-indigo-700">
                                            {payment.financials.commissionRate}% Rate
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-500 mt-0.5">
                                        Calculated as {payment.financials.commissionRate}% platform service fee on customer payment
                                    </p>
                                </div>
                                <span className="text-sm sm:text-base font-bold text-indigo-600 shrink-0">
                                    {formatINR(payment.financials.platformRevenue)}
                                </span>
                            </div>

                            <div className="px-4 py-3.5 flex items-center justify-between gap-4 bg-white">
                                <div className="min-w-0">
                                    <p className="text-sm font-semibold text-[#0e2238]">
                                        Enterprise Net Payable Share
                                    </p>
                                    <p className="text-xs text-slate-500 mt-0.5">
                                        Total payable to enterprise after {payment.financials.commissionRate}% platform commission
                                    </p>
                                </div>
                                <span className="text-sm sm:text-base font-bold text-emerald-600 shrink-0">
                                    {netPayableFormatted}
                                </span>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden flex flex-col">
                    <div className="px-5 py-4 border-b border-slate-100 flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 min-w-0">
                            <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                                <ShieldCheck size={18} />
                            </div>
                            <div className="min-w-0">
                                <h2 className="text-sm sm:text-base font-bold text-[#0e2238] truncate">
                                    Enterprise Payout Account
                                </h2>
                                <p className="text-xs text-slate-500 mt-0.5">
                                    Verified bank and UPI details for disbursing the enterprise payout.
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => navigate(`/admin/enterprises/${payment.enterpriseId}`)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#dce8f5] bg-[#edf4fb] hover:bg-[#e1edf8] text-xs font-semibold text-[#244673] transition-colors cursor-pointer shrink-0"
                        >
                            <span>View Profile</span>
                            <ExternalLink size={12} />
                        </button>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-center">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="rounded-xl border border-[#e2ecf7] bg-[#f4f8fd] px-4 py-3">
                                <p className="text-xs font-medium text-slate-500">
                                    Account Holder Name
                                </p>
                                <p className="text-sm font-semibold text-[#0e2238] mt-1">
                                    {payment.enterpriseBank.accountHolderName}
                                </p>
                            </div>

                            <div className="rounded-xl border border-[#e2ecf7] bg-[#f4f8fd] px-4 py-3">
                                <p className="text-xs font-medium text-slate-500">
                                    Account Type
                                </p>
                                <p className="text-sm font-semibold text-[#0e2238] mt-1">
                                    {BANK_ACCOUNT_TYPE_LABELS[payment.enterpriseBank.accountType as BankAccountType] ??
                                        payment.enterpriseBank.accountType}
                                </p>
                            </div>

                            <div className="rounded-xl border border-[#e2ecf7] bg-[#f4f8fd] px-4 py-3 sm:col-span-2 flex items-center justify-between gap-3">
                                <div className="min-w-0">
                                    <p className="text-xs font-medium text-slate-500">
                                        Bank Account Number
                                    </p>
                                    <div className="flex items-center gap-2 mt-1">
                                        <p className="text-sm font-semibold text-[#0e2238] tracking-wide">
                                            {showAccountNumber
                                                ? payment.enterpriseBank.accountNumber
                                                : maskAccountNumber(payment.enterpriseBank.accountNumber)}
                                        </p>
                                        <button
                                            type="button"
                                            onClick={() => setShowAccountNumber((prev) => !prev)}
                                            title={showAccountNumber ? "Hide Account Number" : "Reveal Account Number"}
                                            className="p-1 text-slate-600 hover:text-[#244673] transition-colors cursor-pointer shrink-0"
                                        >
                                            {showAccountNumber ? <EyeOff size={16} /> : <Eye size={16} />}
                                        </button>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => copyToClipboard(payment.enterpriseBank.accountNumber, "account")}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors cursor-pointer shrink-0"
                                >
                                    {copiedField === "account" ? (
                                        <>
                                            <Check size={13} className="text-emerald-600" />
                                            <span>Copied</span>
                                        </>
                                    ) : (
                                        <>
                                            <Copy size={13} />
                                            <span>Copy</span>
                                        </>
                                    )}
                                </button>
                            </div>

                            <div className="rounded-xl border border-[#e2ecf7] bg-[#f4f8fd] px-4 py-3">
                                <p className="text-xs font-medium text-slate-500">
                                    IFSC Code
                                </p>
                                <p className="text-sm font-semibold text-[#0e2238] mt-1">
                                    {payment.enterpriseBank.ifscCode}
                                </p>
                            </div>

                            <div className="rounded-xl border border-[#e2ecf7] bg-[#f4f8fd] px-4 py-3 min-w-0">
                                <p className="text-xs font-medium text-slate-500">
                                    Verified UPI ID
                                </p>
                                {payment.enterpriseBank.upiId ? (
                                    <div className="flex items-center gap-2 mt-1">
                                        <p className="text-sm font-semibold text-[#0e2238] truncate">
                                            {payment.enterpriseBank.upiId}
                                        </p>
                                        <button
                                            type="button"
                                            onClick={() => copyToClipboard(payment.enterpriseBank.upiId!, "upi")}
                                            title="Copy UPI ID"
                                            className="p-1 rounded-md text-slate-400 hover:text-[#244673] hover:bg-white transition-colors cursor-pointer shrink-0"
                                        >
                                            {copiedField === "upi" ? (
                                                <Check size={14} className="text-emerald-600" />
                                            ) : (
                                                <Copy size={14} />
                                            )}
                                        </button>
                                    </div>
                                ) : (
                                    <p className="text-sm text-slate-400 italic mt-1">Not provided</p>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden flex flex-col">
                    <div className="px-5 py-4 border-b border-slate-100 flex items-start gap-3">
                        <div className={"w-9 h-9 rounded-lg flex items-center justify-center shrink-0 bg-emerald-50 text-emerald-600"}>
                            {isPaid ? <CheckCircle2 size={18} /> : <Receipt size={18} />}
                        </div>
                        <div className="min-w-0">
                            <h2 className="text-sm sm:text-base font-bold text-[#0e2238]">
                                Payout Evidence
                            </h2>
                            <p className="text-xs text-slate-500 mt-0.5">
                                Record of external payout transfer and transaction UTR details.
                            </p>
                        </div>
                    </div>

                    <div className="p-5 flex-1 flex">
                        {isPaid ? (
                            <div className="w-full rounded-xl border border-slate-200/80 overflow-hidden divide-y divide-slate-100 self-start">
                                <div className="px-4 py-3.5 flex items-center justify-between gap-4 bg-white">
                                    <span className="text-xs sm:text-sm font-semibold text-slate-600">
                                        Transfer Method
                                    </span>
                                    <span className="text-sm font-semibold text-[#0e2238]">
                                        {payment.payout.transferMethod ?? "—"}
                                    </span>
                                </div>
                                <div className="px-4 py-3.5 flex items-center justify-between gap-4 bg-white">
                                    <span className="text-xs sm:text-sm font-semibold text-slate-600">
                                        UTR / Reference Number
                                    </span>
                                    <span className="text-sm font-semibold text-[#0e2238] break-all">
                                        {payment.payout.payoutReference ?? "—"}
                                    </span>
                                </div>
                                <div className="px-4 py-3.5 flex items-center justify-between gap-4 bg-white">
                                    <span className="text-xs sm:text-sm font-semibold text-slate-600">
                                        Transferred Date
                                    </span>
                                    <span className="text-sm font-semibold text-[#0e2238]">
                                        {payment.payout.paidAt ? formatDate(payment.payout.paidAt) : "—"}
                                    </span>
                                </div>
                                {payment.payout.receiptUrl && (
                                    <div className="px-4 py-3.5 flex items-center justify-between gap-4 bg-white">
                                        <span className="text-xs sm:text-sm font-semibold text-slate-600">
                                            Transfer Receipt
                                        </span>
                                        <a
                                            href={payment.payout.receiptUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#244673] hover:underline"
                                        >
                                            <span>View Receipt</span>
                                            <ExternalLink size={12} />
                                        </a>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="w-full rounded-xl border border-dashed border-slate-200 bg-slate-50/60 px-6 py-5 flex flex-col items-center justify-center text-center">
                                <div className="w-10 h-10 rounded-full bg-amber-100/80 text-amber-600 flex items-center justify-center mb-3">
                                    <Clock size={18} />
                                </div>
                                <h3 className="text-sm font-bold text-[#0e2238]">
                                    No Payout Disbursed Yet
                                </h3>
                                <p className="text-xs text-slate-500 max-w-md mt-1.5 leading-relaxed">
                                    Funds of {netPayableFormatted} are currently eligible for payout to {payment.enterpriseBank.accountHolderName}. Once transferred externally, record the payout to log the transaction UTR evidence.
                                </p>
                                <button
                                    type="button"
                                    onClick={() => setRecordModalOpen(true)}
                                    className="mt-4 inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[#244673] hover:bg-[#1d395e] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                                >
                                    Record Payout Now
                                </button>
                            </div>
                        )}
                    </div>
                </section>
            </div>

            <RecordPayoutModal
                isOpen={recordModalOpen}
                onClose={() => setRecordModalOpen(false)}
                onSuccess={() => setRefreshKey((prev) => prev + 1)}
                paymentId={payment.paymentId}
                payoutAmount={netPayableFormatted}
            />
        </div>
    );
}
