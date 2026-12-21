import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, FileUp, Loader2, Trash2, X } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { Select } from "../../../components/common/select/Select";
import { handleApiError } from "../../../utils/errorHandler";
import { recordPayoutSchema, type RecordPayoutFormValues } from "../schemas/record-payout.schema";
import { recordAdminPayout } from "../services/admin-payment.service";

interface RecordPayoutModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    paymentId: string;
    payoutAmount: string;
}

const TRANSFER_METHOD_OPTIONS = [
    { value: "IMPS", label: "IMPS" },
    { value: "NEFT", label: "NEFT" },
    { value: "RTGS", label: "RTGS" },
    { value: "UPI", label: "UPI" },
];

export function RecordPayoutModal({isOpen,onClose,onSuccess,paymentId,payoutAmount}: RecordPayoutModalProps) {
    const [receiptFile, setReceiptFile] = useState<File | null>(null);
    const [receiptError, setReceiptError] = useState<string | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    const {register,control,handleSubmit,reset,formState: { errors, isSubmitting },} = useForm<RecordPayoutFormValues>({
        resolver: zodResolver(recordPayoutSchema),
    });

    const onSubmit = async (values: RecordPayoutFormValues) => {
        try {
            await recordAdminPayout(paymentId, {
                transferMethod: values.transferMethod,
                payoutReference: values.payoutReference,
                paidAt: values.paidAt,
                image: receiptFile,
            });
            toast.success("Payout recorded successfully");
            onSuccess();
            handleClose();
        } catch (error) {
            handleApiError(error, "Failed to record payout");
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const allowedTypes = ["image/png", "image/jpeg", "image/webp"];
        if (!allowedTypes.includes(file.type)) {
            setReceiptError("Only PNG, JPG, and WebP images are allowed");
            setReceiptFile(null);
            e.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setReceiptError("Receipt image must be less than 5 MB");
            setReceiptFile(null);
            e.target.value = "";
            return;
        }

        setReceiptError(null);
        setReceiptFile(file);
    };

    const handleClose = () => {
        reset();
        setReceiptFile(null);
        onClose();
    };

    useEffect(() => {
        if (!receiptFile) {
            const frame = requestAnimationFrame(() => setPreviewUrl(null));
            return () => cancelAnimationFrame(frame);
        }
        const url = URL.createObjectURL(receiptFile);
        const frame = requestAnimationFrame(() => setPreviewUrl(url));
        return () => {
            cancelAnimationFrame(frame);
            URL.revokeObjectURL(url);
        };
    }, [receiptFile]);

    if (!isOpen) return null;


    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-3 sm:p-4">
            <div className="w-full max-w-lg bg-white rounded-2xl border border-slate-200/80 shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
                <div className="px-5 py-4 bg-[#f4f8fd] border-b border-[#e2ecf7] flex items-center justify-between gap-3 shrink-0">
                    <div className="min-w-0">
                        <h3 className="text-sm sm:text-base font-bold text-[#0e2238] truncate">
                            Record Payout Evidence
                        </h3>
                        <p className="text-xs text-slate-500 truncate">
                            Log external bank or UPI transfer details
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={handleClose}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-[#0e2238] hover:bg-white/80 transition-colors cursor-pointer shrink-0"
                        aria-label="Close modal"
                    >
                        <X size={18} />
                    </button>
                </div>

                <form noValidate onSubmit={handleSubmit(onSubmit)} className="p-5 space-y-4 overflow-y-auto custom-scrollbar">
                    <div className="rounded-xl border border-[#e2ecf7] bg-[#f4f8fd] px-4 py-3 flex items-center justify-between gap-3">
                        <span className="text-xs font-medium text-slate-600">
                            Net Payout Amount
                        </span>
                        <span className="text-base sm:text-lg font-bold text-[#0e2238]">
                            {payoutAmount}
                        </span>
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-slate-600 mb-1.5">
                            Transfer Method
                        </label>
                        <Controller
                            name="transferMethod"
                            control={control}
                            render={({ field }) => (
                                <Select
                                    value={field.value ?? ""}
                                    onChange={field.onChange}
                                    options={TRANSFER_METHOD_OPTIONS}
                                    placeholder="Select transfer method"
                                    className="w-full"
                                />
                            )}
                        />
                        {errors.transferMethod && (
                            <p className="text-xs text-rose-600 mt-1">{errors.transferMethod.message}</p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="payoutReference"
                            className="block text-xs font-medium text-slate-600 mb-1.5"
                        >
                            UTR / Transaction Reference Number
                        </label>
                        <input
                            id="payoutReference"
                            type="text"
                            {...register("payoutReference", {
                                onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                                    e.target.value = e.target.value.toUpperCase();
                                },
                            })}
                            placeholder="e.g. UTR328491029384"
                            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#0e2238] placeholder:text-slate-400 focus:outline-none focus:ring-2 uppercase ${
                                errors.payoutReference
                                    ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/10"
                                    : "border-slate-200 focus:border-[#244673] focus:ring-[#244673]/10"
                            }`}
                        />
                        {errors.payoutReference && (
                            <p className="text-xs text-rose-600 mt-1">{errors.payoutReference.message}</p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="paidAt"
                            className="block text-xs font-medium text-slate-600 mb-1.5"
                        >
                            Transfer Date
                        </label>
                        <input
                            id="paidAt"
                            type="date"
                            {...register("paidAt")}
                            className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-[#0e2238] focus:outline-none focus:ring-2 ${
                                errors.paidAt
                                    ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/10"
                                    : "border-slate-200 focus:border-[#244673] focus:ring-[#244673]/10"
                            }`}
                        />
                        {errors.paidAt && (
                            <p className="text-xs text-rose-600 mt-1">{errors.paidAt.message}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-slate-600 mb-1.5">
                            Transfer Receipt / Screenshot (Optional)
                        </label>
                        {previewUrl && receiptFile ? (
                            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2.5">
                                <img
                                    src={previewUrl}
                                    alt={receiptFile.name}
                                    className="w-full max-h-44 object-contain rounded-lg bg-white border border-slate-200/70"
                                />
                                <div className="flex items-center justify-between gap-3">
                                    <div className="min-w-0">
                                        <p className="text-xs font-semibold text-[#0e2238] truncate">
                                            {receiptFile.name}
                                        </p>
                                        <p className="text-[11px] text-slate-500">
                                            {(receiptFile.size / 1024).toFixed(0)} KB
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setReceiptFile(null);
                                            setReceiptError(null);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-xs font-semibold text-rose-600 transition-colors cursor-pointer shrink-0"
                                    >
                                        <Trash2 size={13} />
                                        <span>Remove</span>
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <label
                                className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-dashed cursor-pointer transition-colors ${
                                    receiptError
                                        ? "border-rose-500 bg-rose-50/40"
                                        : "border-slate-300 bg-slate-50/60 hover:bg-slate-50"
                                }`}
                            >
                                <div className="flex items-center gap-2.5 min-w-0">
                                    <FileUp size={16} className="text-[#244673] shrink-0" />
                                    <span className="text-xs text-slate-600 truncate">
                                        Upload bank receipt (PNG, JPG, WebP · Max 5 MB)
                                    </span>
                                </div>
                                <span className="text-xs font-semibold text-[#244673] shrink-0">
                                    Browse
                                </span>
                                <input
                                    type="file"
                                    accept="image/png,image/jpeg,image/webp"
                                    onChange={handleFileChange}
                                    className="hidden"
                                />
                            </label>
                        )}
                        {receiptError && (
                            <p className="text-xs text-rose-600 mt-1">{receiptError}</p>
                        )}
                    </div>

                    <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2.5">
                        <button
                            type="button"
                            onClick={handleClose}
                            className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-700 transition-colors cursor-pointer"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#244673] hover:bg-[#1d395e] disabled:opacity-60 text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors cursor-pointer"
                        >
                            {isSubmitting ? <Loader2 size={15} className="animate-spin" /> : <CheckCircle2 size={15} />}
                            <span>{isSubmitting ? "Saving..." : "Confirm & Save Payout"}</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
