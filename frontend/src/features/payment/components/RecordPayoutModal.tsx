import { useState } from "react";
import { CheckCircle2, FileUp, X } from "lucide-react";

interface RecordPayoutModalProps {
    isOpen: boolean;
    onClose: () => void;
    payoutAmount: string;
}

const TRANSFER_METHODS = ["IMPS", "NEFT", "RTGS", "UPI"] as const;

export function RecordPayoutModal({
    isOpen,
    onClose,
    payoutAmount,
}: RecordPayoutModalProps) {
    const [transferMethod, setTransferMethod] = useState<string>("IMPS");
    const [utrNumber, setUtrNumber] = useState("");
    const [transferDate, setTransferDate] = useState(() => {
        const now = new Date();
        return now.toISOString().slice(0, 16);
    });
    const [receiptName, setReceiptName] = useState<string | null>(null);

    if (!isOpen) return null;

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setReceiptName(file.name);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-3 sm:p-4">
            <div className="w-full max-w-lg bg-white rounded-2xl border border-slate-200/80 shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
                <div className="px-5 py-4 bg-[#f4f8fd] border-b border-[#e2ecf7] flex items-center justify-between gap-3 shrink-0">
                    <div className="flex items-center gap-2.5 min-w-0">
                     
                        <div className="min-w-0">
                            <h3 className="text-sm sm:text-base font-bold text-[#0e2238] truncate">
                                Record Payout Evidence
                            </h3>
                            <p className="text-xs text-slate-500 truncate">
                                Log an external bank transfer or UPI disbursement to the enterprise.
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="p-1.5 rounded-lg text-slate-500 hover:text-[#0e2238] hover:bg-white/80 transition-colors cursor-pointer shrink-0"
                        aria-label="Close modal"
                    >
                        <X size={18} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-5 space-y-4 overflow-y-auto">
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
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {TRANSFER_METHODS.map((method) => {
                                const active = transferMethod === method;
                                return (
                                    <button
                                        key={method}
                                        type="button"
                                        onClick={() => setTransferMethod(method)}
                                        className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                                            active
                                                ? "bg-[#244673] text-white border-[#244673]"
                                                : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                                        }`}
                                    >
                                        {method}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div>
                        <label
                            htmlFor="utrNumber"
                            className="block text-xs font-medium text-slate-600 mb-1.5"
                        >
                            UTR / Transaction Reference Number
                        </label>
                        <input
                            id="utrNumber"
                            type="text"
                            required
                            value={utrNumber}
                            onChange={(e) => setUtrNumber(e.target.value)}
                            placeholder="e.g. UTR328491029384"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0e2238] placeholder:text-slate-400 focus:outline-none focus:border-[#244673] focus:ring-2 focus:ring-[#244673]/10"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="transferDate"
                            className="block text-xs font-medium text-slate-600 mb-1.5"
                        >
                            Transfer Date &amp; Time
                        </label>
                        <input
                            id="transferDate"
                            type="datetime-local"
                            required
                            value={transferDate}
                            onChange={(e) => setTransferDate(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#0e2238] focus:outline-none focus:border-[#244673] focus:ring-2 focus:ring-[#244673]/10"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-medium text-slate-600 mb-1.5">
                            Transfer Receipt / Screenshot (Optional)
                        </label>
                        <label className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-dashed border-slate-300 bg-slate-50/60 hover:bg-slate-50 cursor-pointer transition-colors">
                            <div className="flex items-center gap-2.5 min-w-0">
                                <FileUp size={16} className="text-[#244673] shrink-0" />
                                <span className="text-xs text-slate-600 truncate">
                                    {receiptName ?? "Upload bank receipt (PNG, JPG, PDF)"}
                                </span>
                            </div>
                            <span className="text-xs font-semibold text-[#244673] shrink-0">
                                Browse
                            </span>
                            <input
                                type="file"
                                accept="image/*,.pdf"
                                onChange={handleFileChange}
                                className="hidden"
                            />
                        </label>
                    </div>

                    <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2.5">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-700 transition-colors cursor-pointer"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#244673] hover:bg-[#1d395e] text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors cursor-pointer"
                        >
                            <CheckCircle2 size={15} />
                            <span>Confirm &amp; Save Payout</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
