import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Check, IndianRupee, Lock, ShieldCheck } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { APP_ROUTES } from "../../../constants/routes.constants";
import { CheckoutSkeleton } from "../components/CheckoutSkeleton";
import { handleApiError } from "../../../utils/errorHandler";
import {createPayment,failPayment,getCheckoutSummary,verifyPayment} from "../services/payment.service";
import type { CheckoutSummary } from "../types/payment.types";
import { formatINR } from "../utils/formatCurrency";
import { loadRazorpayScript } from "../utils/loadRazorpay";

const MIN_ADVANCE_PERCENTAGE = 10;

const PRESET_PERCENTAGES = [
    { label: "10% Advance", value: 10, isMin: true },
    { label: "25% Advance", value: 25, isMin: false },
    { label: "50% Advance", value: 50, isMin: false },
    { label: "100% Full", value: 100, isMin: false },
];

export default function CheckoutPage() {
    const navigate = useNavigate();
    const { quotationId } = useParams<{ quotationId: string }>();

    const [checkout, setCheckout] = useState<CheckoutSummary | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isPaying, setIsPaying] = useState(false);
    const [amountInput, setAmountInput] = useState("");

    useEffect(() => {
        if (!quotationId) {
            navigate(APP_ROUTES.CUSTOMER.QUOTATIONS, { replace: true });
            return;
        }

        let isMounted = true;

        const loadCheckout = async () => {
            try {
                const data = await getCheckoutSummary(quotationId);
                if (!isMounted) return;
                setCheckout(data);
                setAmountInput(
                    String(Math.round((data.totalAmount * MIN_ADVANCE_PERCENTAGE) / 100))
                );
            } catch (error) {
                if (isMounted) {
                    handleApiError(error, "Failed to load checkout details");
                    navigate(APP_ROUTES.CUSTOMER.QUOTATION_DETAILS_PATH(quotationId), { replace: true });
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        loadCheckout();

        return () => {
            isMounted = false;
        };
    }, [quotationId, navigate]);


    const { minAmount, amount, remainingBalance, amountError } = useMemo(() => {
        if (!checkout) {
            return { minAmount: 0, amount: 0, remainingBalance: 0, amountError: "" };
        }

        const min = Math.round((checkout.totalAmount * MIN_ADVANCE_PERCENTAGE) / 100);
        const currentAmount = Number(amountInput) || 0;
        const remaining = Math.max(0, checkout.totalAmount - currentAmount);

        let error = "";
        if (currentAmount < min) {
            error = `Minimum agreed advance is ${formatINR(min)}.`;
        } else if (currentAmount > checkout.totalAmount) {
            error = `Amount cannot exceed ${formatINR(checkout.totalAmount)}.`;
        }

        return {
            minAmount: min,
            amount: currentAmount,
            remainingBalance: remaining,
            amountError: error,
        };
    }, [checkout, amountInput]);

    const handleProceedToPay = async () => {
        if (!checkout || !quotationId || amountError || isPaying) return;

        setIsPaying(true);

        try {
            const isScriptLoaded = await loadRazorpayScript();
            if (!isScriptLoaded || !window.Razorpay) {
                throw new Error("Unable to load Razorpay checkout. Please try again.");
            }

            const paymentSession = await createPayment({ quotationId, amount });
            let paymentAttemptFinished = false;

            const rzp = new window.Razorpay({
                key: paymentSession.keyId,
                amount: paymentSession.amountInPaise,
                currency: paymentSession.currency,
                name: "Dealio",
                description: `${checkout.itemName} - ${checkout.enterpriseName}`,
                order_id: paymentSession.razorpayReferenceId,
                theme: { color: "#244673" },
                handler: async (response) => {
                    paymentAttemptFinished = true;
                    try {
                        const verified = await verifyPayment({
                            razorpayReferenceId: response.razorpay_order_id,
                            razorpayPaymentId: response.razorpay_payment_id,
                            razorpaySignature: response.razorpay_signature,
                        });
                        navigate(APP_ROUTES.CUSTOMER.PAYMENT_SUCCESS, {
                            replace: true,
                            state: verified,
                        });
                    } catch (error) {
                        handleApiError(error, "Payment verification failed");
                        setIsPaying(false);
                    }
                },
                modal: {
                    ondismiss: async () => {
                        if (paymentAttemptFinished) return;

                        if (failedPaymentPayload) {
                            paymentAttemptFinished = true;
                            try {
                                const failed = await failPayment(failedPaymentPayload);
                                navigate(APP_ROUTES.CUSTOMER.PAYMENT_FAILED, {
                                    replace: true,
                                    state: failed,
                                });
                            } catch (error) {
                                handleApiError(error, "Payment failed");
                                setIsPaying(false);
                            }
                            return;
                        }

                        setIsPaying(false);
                    },
                },
            });

            let failedPaymentPayload: {
                razorpayReferenceId: string;
                razorpayPaymentId?: string;
            } | null = null;

            rzp.on("payment.failed", (response) => {
                if (paymentAttemptFinished) return;
                failedPaymentPayload = {
                    razorpayReferenceId:  response.error?.metadata?.order_id || paymentSession.razorpayReferenceId,
                    razorpayPaymentId: response.error?.metadata?.payment_id || undefined,
                };
            });

            rzp.open();
        } catch (error) {
            handleApiError(error, "Failed to initiate payment");
            setIsPaying(false);
        }
    };

    if (isLoading || !checkout) {
        return <CheckoutSkeleton />;
    }

    return (
        <div className="w-full space-y-6 pb-12">
            <button
                type="button"
                onClick={() => navigate(APP_ROUTES.CUSTOMER.QUOTATION_DETAILS_PATH(checkout.quotationId))}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 hover:text-[#244673] transition-colors cursor-pointer"
            >
                <ArrowLeft size={16} />
                <span>Back to Quotation</span>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div className="lg:col-span-7 w-full h-full bg-white rounded-2xl border border-[#dce8f5] shadow-xs p-5 sm:p-7 flex flex-col gap-6">
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded-lg bg-[#edf4fb] border border-[#dce8f5] flex items-center justify-center text-[#244673] shrink-0">
                                    <IndianRupee size={16} />
                                </div>
                                <h1 className="text-lg sm:text-xl font-bold text-[#0F1D2F] m-0">
                                    How many rupees do you want to pay now?
                                </h1>
                            </div>
                            <p className="text-xs sm:text-sm text-slate-500 leading-relaxed m-0">
                                This is an advance deposit. You can choose the agreed minimum advance or enter any higher amount up to 100% full payment.
                            </p>
                        </div>

                        <div className="space-y-2.5">
                            <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                Choose a preset percentage or type an amount below:
                            </span>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                {PRESET_PERCENTAGES.map((preset) => {
                                    const presetAmount = Math.round((checkout.totalAmount * preset.value) / 100);
                                    const isActive = !amountError && amount === presetAmount;

                                    return (
                                        <button
                                            key={preset.value}
                                            type="button"
                                            onClick={() => setAmountInput(String(presetAmount))}
                                            className={`rounded-xl border px-3 py-3 text-center transition-all cursor-pointer ${
                                                isActive
                                                    ? "bg-[#edf4fb] border-[#244673] ring-1 ring-[#244673]/20"
                                                    : "bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/60"
                                            }`}
                                        >
                                            <span className="block text-xs sm:text-sm font-bold text-[#0F1D2F]">
                                                {preset.label}
                                            </span>
                                            <span className="block text-xs text-slate-500 mt-0.5">
                                                {formatINR(presetAmount)}
                                            </span>
                                            {preset.isMin && (
                                                <span className="inline-block mt-1 text-[10px] font-bold uppercase tracking-wider text-amber-600">
                                                    Agreed Min
                                                </span>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <div
                                className={`rounded-xl border bg-slate-50/40 px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                                    amountError
                                        ? "border-red-400 bg-red-50/20"
                                        : "border-slate-200"
                                }`}
                            >
                                <div className="flex-1 min-w-0">
                                    <label
                                        htmlFor="advance-amount-input"
                                        className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1"
                                    >
                                        Advance Rupee Amount to Pay Now
                                    </label>
                                    <div className="flex items-center gap-1.5">
                                        <span className="text-xl sm:text-2xl font-extrabold text-[#244673]">
                                            ₹
                                        </span>
                                        <input
                                            id="advance-amount-input"
                                            type="text"
                                            inputMode="numeric"
                                            value={amountInput}
                                            onChange={(e) => {
                                                const digits = e.target.value.replace(/[^0-9]/g, "");
                                                if (digits === "") {
                                                    setAmountInput("");
                                                    return;
                                                }
                                                setAmountInput(
                                                    String(Math.min(checkout.totalAmount, Number(digits)))
                                                );
                                            }}
                                            className="w-full bg-transparent text-xl sm:text-2xl font-extrabold text-[#0F1D2F] focus:outline-none"
                                        />
                                    </div>
                                </div>

                                <span className="text-xs font-medium text-slate-500 shrink-0">
                                    Agreed min: {formatINR(minAmount)}
                                </span>
                            </div>

                            {amountError && (
                                <p className="text-xs font-medium text-red-600 m-0">
                                    {amountError}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/60 p-4 sm:p-5 flex items-start gap-3.5">
                        <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                            <ShieldCheck size={20} />
                        </div>
                        <div className="space-y-1">
                            <h3 className="text-sm font-bold text-emerald-950 m-0">
                                Trusted Dealio Payment
                            </h3>
                            <p className="text-xs text-emerald-800/90 leading-relaxed m-0">
                                Your payment is safely processed through Dealio for your accepted proposal with{" "}
                                <span className="font-semibold text-emerald-950">
                                    {checkout.enterpriseName}
                                </span>
                                . Once completed, your proposal status updates automatically and both parties receive instant confirmation. You can track your payment history and remaining balance anytime directly from your account.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-5 w-full h-full bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 sm:p-6 flex flex-col justify-between gap-5">
                    <div className="space-y-5">
                        <div className="pb-4 border-b border-slate-100">
                            <h2 className="text-base sm:text-lg font-bold text-[#0F1D2F] m-0">
                                Payment Summary
                            </h2>
                        </div>

                        <div className="pb-4 border-b border-slate-100 space-y-2.5 text-xs sm:text-sm">
                            <div className="flex items-center justify-between gap-3">
                                <span className="text-slate-500 shrink-0">Item Name</span>
                                <span className="font-semibold text-slate-800 text-right truncate">
                                    {checkout.itemName}
                                </span>
                            </div>

                            <div className="flex items-center justify-between gap-3">
                                <span className="text-slate-500 shrink-0">Enterprise</span>
                                <span className="font-semibold text-slate-800 text-right truncate">
                                    {checkout.enterpriseName}
                                </span>
                            </div>

                            <div className="flex items-center justify-between">
                                <span className="text-slate-500">Quantity</span>
                                <span className="font-semibold text-slate-800">
                                    {checkout.quantity}{" "}
                                    {checkout.quantity === 1 ? "Unit" : "Units"}
                                </span>
                            </div>

                            <div className="flex items-center justify-between">
                                <span className="text-slate-500">Unit Price</span>
                                <span className="font-semibold text-slate-800">
                                    {formatINR(checkout.unitPrice)}
                                </span>
                            </div>
                        </div>

                        <div className="pb-4 border-b border-slate-100 space-y-2.5 text-xs sm:text-sm">
                            <div className="flex items-center justify-between">
                                <span className="text-slate-500">Platform Fee</span>
                                <span className="font-semibold text-emerald-600">FREE</span>
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <span className="text-sm sm:text-base font-bold text-[#0F1D2F]">
                                Total Amount
                            </span>
                            <span className="text-lg sm:text-xl font-extrabold text-[#0F1D2F]">
                                {formatINR(checkout.totalAmount)}
                            </span>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="rounded-xl border border-dashed border-[#244673]/35 bg-[#edf4fb]/70 p-4 space-y-2">
                            <div className="flex items-center justify-between gap-2">
                                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#204066]">
                                    <Check size={14} className="text-[#244673]" />
                                    Advance Payable Now
                                </span>
                                <span className="text-lg sm:text-xl font-extrabold text-[#244673]">
                                    {formatINR(amount)}
                                </span>
                            </div>

                            <div className="flex items-center justify-between text-xs text-slate-600 pt-1 border-t border-[#dce8f5]">
                                <span>Remaining Balance</span>
                                <span className="font-bold text-slate-800">
                                    {formatINR(remainingBalance)}
                                </span>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={handleProceedToPay}
                            disabled={Boolean(amountError) || isPaying}
                            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#244673] hover:bg-[#1b3659] active:bg-[#152a45] disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-semibold shadow-sm hover:shadow-md transition-all cursor-pointer"
                        >
                            <Lock size={16} />
                            <span>{isPaying ? "Processing Payment..." : "Continue to Payment"}</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
