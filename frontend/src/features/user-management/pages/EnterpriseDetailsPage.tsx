import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AlertTriangle, ArrowLeft, Ban, Building2, Calendar, Check, CheckCircle2, Copy, Eye, EyeOff, FileText, IndianRupee, Landmark, Phone, RotateCcw, ShieldCheck, User } from "lucide-react";
import { toast } from "react-toastify";
import ConfirmationModal from "../../../components/common/confirmationModel/ConfirmationModal";
import ReasonModal from "../../../components/common/ReasonModal/ReasonModel";
import { BUSINESS_TYPE_LABELS, DOCUMENT_TYPE_LABELS, type BusinessType, type DocumentType } from "../../../constants/enterprise.constants";
import { formatDate } from "../../../utils/dateFormatter";
import { maskAccountNumber } from "../../../utils/maskAccountNumber";
import { handleApiError } from "../../../utils/errorHandler";
import { formatCount } from "../../../utils/numberFormatter";
import { EnterpriseDetailsSkeleton } from "../components/EnterpriseDetailsSkeleton";
import { getEnterpriseDetails, reactivateEnterpriseAccount, suspendEnterpriseAccount, } from "../service/user-management.service";
import type { EnterpriseDetails } from "../types/enterprise-details.types";

export default function EnterpriseDetailsPage() {
    const navigate = useNavigate();
    const { enterpriseId } = useParams<{ enterpriseId: string }>();
    const [enterprise, setEnterprise] = useState<EnterpriseDetails | null>(null);
    const [loading, setLoading] = useState(true);
    const [copiedField, setCopiedField] = useState<string | null>(null);
    const [showAccountNumber, setShowAccountNumber] = useState(false);
    const [suspendModalOpen, setSuspendModalOpen] = useState(false);
    const [reactivateModalOpen, setReactivateModalOpen] = useState(false);
    const [actionLoading, setActionLoading] = useState(false);

    useEffect(() => {
        if (!enterpriseId) return;

        let cancelled = false;
        const fetchDetails = async () => {
            setLoading(true);
            try {
                const data = await getEnterpriseDetails(enterpriseId);
                if (!cancelled) {
                    setEnterprise(data);
                }
            } catch (error) {
                if (!cancelled) {
                    handleApiError(error, "Failed to load enterprise details");
                    navigate("/admin/enterprises");
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        void fetchDetails();
        return () => {
            cancelled = true;
        };
    }, [enterpriseId, navigate]);

    const handleCopy = async (field: string, value: string) => {
        await navigator.clipboard.writeText(value);
        setCopiedField(field);
        setTimeout(() => setCopiedField(null), 1800);
    };

    const handleSuspendConfirm = async (reason: string) => {
        if (!enterprise) return;
        try {
            setActionLoading(true);
            await suspendEnterpriseAccount(enterprise.accountId, reason);
            setEnterprise((prev) =>
                prev ? { ...prev, status: "SUSPENDED", suspensionReason: reason } : prev
            );
            setSuspendModalOpen(false);
            toast.success("Enterprise account suspended successfully");
        } catch (error) {
            handleApiError(error, "Failed to suspend enterprise account");
        } finally {
            setActionLoading(false);
        }
    };

    const handleReactivateConfirm = async () => {
        if (!enterprise) return;
        try {
            setActionLoading(true);
            await reactivateEnterpriseAccount(enterprise.accountId);
            setEnterprise((prev) =>
                prev ? { ...prev, status: "ACTIVE", suspensionReason: null } : prev
            );
            setReactivateModalOpen(false);
            toast.success("Enterprise account reactivated successfully");
        } catch (error) {
            handleApiError(error, "Failed to reactivate enterprise account");
        } finally {
            setActionLoading(false);
        }
    };

    if (loading || !enterprise) {
        return <EnterpriseDetailsSkeleton />;
    }

    return (
        <div className="w-full space-y-5 pb-12">
            <button
                type="button"
                onClick={() => navigate("/admin/enterprises")}
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#244673] transition-colors cursor-pointer"
            >
                <ArrowLeft size={16} />
                <span>Back to Enterprises</span>
            </button>

            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs px-5 py-4 sm:px-6 sm:py-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4 min-w-0">
                        <div className="w-12 h-12 rounded-full bg-[#2f5581] flex items-center justify-center text-white shrink-0 shadow-xs overflow-hidden">
                            {enterprise.avatarUrl ? (
                                <img
                                    src={enterprise.avatarUrl}
                                    alt={enterprise.name}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                    <path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-3.33 0-10 1.67-10 5v3h20v-3c0-3.33-6.67-5-10-5z" />
                                </svg>
                            )}
                        </div>
                        <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2.5">
                                <h1 className="text-lg sm:text-xl font-bold text-[#0e2238] tracking-tight truncate">
                                    {enterprise.name}
                                </h1>
                                <span
                                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                                        enterprise.status === "ACTIVE"
                                            ? "bg-emerald-50 text-emerald-700 border-emerald-200/80"
                                            : "bg-rose-50 text-rose-700 border-rose-200/80"
                                    }`}
                                >
                                    <CheckCircle2 size={12} />
                                    {enterprise.status === "ACTIVE" ? "Active" : "Suspended"}
                                </span>
                            </div>
                            <p className="text-xs sm:text-sm text-slate-500 mt-0.5 truncate">
                                {enterprise.email}
                            </p>
                        </div>
                    </div>

                    {enterprise.status === "ACTIVE" ? (
                        <button
                            type="button"
                            onClick={() => setSuspendModalOpen(true)}
                            className="self-start sm:self-center inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200/80 text-xs font-semibold transition-colors cursor-pointer shrink-0"
                        >
                            <Ban size={13} />
                            <span>Suspend Enterprise</span>
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={() => setReactivateModalOpen(true)}
                            className="self-start sm:self-center inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200/80 text-xs font-semibold transition-colors cursor-pointer shrink-0"
                        >
                            <RotateCcw size={13} />
                            <span>Reactivate Enterprise</span>
                        </button>
                    )}
                </div>

                {enterprise.status === "SUSPENDED" && enterprise.suspensionReason && (
                    <div className="mt-4 flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-50/80 border border-rose-200/80 text-rose-800">
                        <AlertTriangle size={16} className="text-rose-600 shrink-0 mt-0.5" />
                        <div className="text-xs sm:text-sm">
                            <span className="font-semibold">Suspension Reason: </span>
                            <span>{enterprise.suspensionReason}</span>
                        </div>
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#edf4fb] border border-[#dce8f5] flex items-center justify-center text-[#244673] shrink-0">
                        <FileText size={20} />
                    </div>
                    <div>
                        <p className="text-xs sm:text-[13px] font-semibold text-slate-600">
                            Total Proposals Created
                        </p>
                        <p className="text-2xl font-bold text-[#0e2238] mt-0.5">
                            {formatCount(enterprise.stats.totalProposalsCreated)}
                        </p>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200/70 flex items-center justify-center text-emerald-600 shrink-0">
                        <CheckCircle2 size={20} />
                    </div>
                    <div>
                        <p className="text-xs sm:text-[13px] font-semibold text-slate-600">
                            Total Proposals Accepted
                        </p>
                        <p className="text-2xl font-bold text-[#0e2238] mt-0.5">
                            {formatCount(enterprise.stats.totalProposalsAccepted)}
                        </p>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#edf4fb] border border-[#dce8f5] flex items-center justify-center text-[#244673] shrink-0">
                        <IndianRupee size={20} />
                    </div>
                    <div>
                        <p className="text-xs sm:text-[13px] font-semibold text-slate-600">
                            Completed Deal Value
                        </p>
                        <p className="text-2xl font-bold text-[#0e2238] mt-0.5">
                            {(enterprise.stats.completedDealValue)}
                        </p>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
                <div className="px-6 py-3.5 bg-[#f4f8fd] text-[#0e2238] border-b border-[#e2ecf7] flex items-center gap-2.5">
                    <Building2 size={18} className="text-[#244673]" />
                    <h2 className="text-sm sm:text-base font-bold">Enterprise Information</h2>
                </div>

                <div className="p-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    <div>
                        <p className="text-xs sm:text-[13px] font-semibold text-slate-600">
                            Contact Person
                        </p>
                        <p className="text-sm font-semibold text-slate-800 mt-1 inline-flex items-center gap-1.5">
                            <User size={14} className="text-slate-400" />
                            {enterprise.contactPerson}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs sm:text-[13px] font-semibold text-slate-600">
                            Phone Number
                        </p>
                        <p className="text-sm font-semibold text-slate-800 mt-1 inline-flex items-center gap-1.5">
                            <Phone size={14} className="text-slate-400" />
                            {enterprise.phone || "Not provided"}
                        </p>
                    </div>

                    <div>
                        <p className="text-xs sm:text-[13px] font-semibold text-slate-600">
                            Category
                        </p>
                        <span className="inline-flex items-center mt-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-[#edf4fb] text-[#244673] border border-[#dce8f5]">
                            {enterprise.category || "Uncategorized"}
                        </span>
                    </div>

                    <div>
                        <p className="text-xs sm:text-[13px] font-semibold text-slate-600">
                            Account Created
                        </p>
                        <p className="text-sm font-semibold text-slate-800 mt-1 inline-flex items-center gap-1.5">
                            <Calendar size={14} className="text-slate-400" />
                            {formatDate(enterprise.createdAt)}
                        </p>
                    </div>

                    <div className="md:col-span-1 xl:col-span-2">
                        <p className="text-xs sm:text-[13px] font-semibold text-slate-600">
                            Subcategories
                        </p>
                        <div className="flex flex-wrap gap-2 mt-1.5">
                            {enterprise.subcategories?.length ? (
                                enterprise.subcategories.map((sub) => (
                                    <span
                                        key={sub}
                                        className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200/80"
                                    >
                                        {sub}
                                    </span>
                                ))
                            ) : (
                                <span className="text-sm text-slate-400 italic">None</span>
                            )}
                        </div>
                    </div>

                    <div className="md:col-span-2 xl:col-span-3 pt-4 border-t border-slate-100">
                        <p className="text-xs sm:text-[13px] font-semibold text-slate-600">
                            Description
                        </p>
                        <p className="text-sm text-slate-700 leading-relaxed mt-1.5">
                            {enterprise.description || "No description provided."}
                        </p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden flex flex-col">
                    <div className="px-6 py-3.5 bg-[#f4f8fd] text-[#0e2238] border-b border-[#e2ecf7] flex items-center gap-2.5">
                        <ShieldCheck size={18} className="text-[#244673]" />
                        <h2 className="text-sm sm:text-base font-bold">KYC Verification</h2>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                                <p className="text-xs sm:text-[13px] font-semibold text-slate-600">
                                    Business Type
                                </p>
                                <p className="text-sm font-semibold text-slate-800 mt-1">
                                    {BUSINESS_TYPE_LABELS[enterprise.kyc.businessType as BusinessType] ?? enterprise.kyc.businessType}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs sm:text-[13px] font-semibold text-slate-600">
                                    Full Legal Name
                                </p>
                                <p className="text-sm font-semibold text-slate-800 mt-1">
                                    {enterprise.kyc.legalEntityName}
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                                <p className="text-xs sm:text-[13px] font-semibold text-slate-600">
                                    Identification Document Type
                                </p>
                                <p className="text-sm font-semibold text-slate-800 mt-1">
                                    {DOCUMENT_TYPE_LABELS[enterprise.kyc.documentType as DocumentType] ?? enterprise.kyc.documentType}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs sm:text-[13px] font-semibold text-slate-600">
                                    Last Updated
                                </p>
                                <p className="text-sm font-semibold text-slate-800 mt-1">
                                    {formatDate(enterprise.kyc.updatedAt)}
                                </p>
                            </div>
                        </div>

                        <div className="pt-2">
                            <p className="text-xs sm:text-[13px] font-semibold text-slate-600 mb-2">
                                Verification Document
                            </p>
                            <div className="flex items-center justify-between gap-3 p-3.5 sm:p-4 min-h-[72px] rounded-xl bg-slate-50 border border-slate-200/80">
                                <div className="flex items-center gap-3 min-w-0">
                                    <div className="w-9 h-9 rounded-lg bg-rose-50 border border-rose-200/70 flex items-center justify-center text-rose-600 shrink-0">
                                        <FileText size={17} />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-xs sm:text-sm font-semibold text-slate-800 truncate">
                                            {DOCUMENT_TYPE_LABELS[enterprise.kyc.documentType as DocumentType] ?? enterprise.kyc.documentType}
                                        </p>
                                    </div>
                                </div>

                                <a
                                    href={enterprise.kyc.documentUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors cursor-pointer shrink-0 no-underline"
                                >
                                    <Eye size={13} />
                                    <span>View</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden flex flex-col">
                    <div className="px-6 py-3.5 bg-[#f4f8fd] text-[#0e2238] border-b border-[#e2ecf7] flex items-center gap-2.5">
                        <Landmark size={18} className="text-[#244673]" />
                        <h2 className="text-sm sm:text-base font-bold">
                            Bank & Settlement Details
                        </h2>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-center">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="rounded-xl border border-[#e2ecf7] bg-[#f4f8fd] px-4 py-3">
                                <p className="text-xs font-medium text-slate-500">
                                    Account Holder Name
                                </p>
                                <p className="text-sm font-semibold text-[#0e2238] mt-1">
                                    {enterprise.bank.accountHolderName}
                                </p>
                            </div>

                            <div className="rounded-xl border border-[#e2ecf7] bg-[#f4f8fd] px-4 py-3">
                                <p className="text-xs font-medium text-slate-500">
                                    Account Type
                                </p>
                                <p className="text-sm font-semibold text-[#0e2238] mt-1">
                                    {enterprise.bank?.accountType === "CURRENT"
                                        ? "Current Account"
                                        : enterprise.bank?.accountType === "SAVINGS"
                                        ? "Savings Account"
                                        : enterprise.bank?.accountType}
                                </p>
                            </div>

                            <div className="rounded-xl border border-[#e2ecf7] bg-[#f4f8fd] px-4 py-3 sm:col-span-2 flex items-center justify-between gap-3">
                                <div className="min-w-0">
                                    <p className="text-xs font-medium text-slate-500">
                                        Bank Account Number
                                    </p>
                                    <div className="flex items-center gap-2 mt-1">
                                        <p className="text-sm font-bold text-[#0e2238] tracking-wide">
                                            {showAccountNumber
                                                ? enterprise.bank?.accountNumber
                                                : maskAccountNumber(enterprise.bank?.accountNumber)}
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
                                    onClick={() => handleCopy("account", enterprise.bank?.accountNumber ?? "")}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors cursor-pointer shrink-0"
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
                                <p className="text-sm font-bold text-[#0e2238] mt-1">
                                    {enterprise.bank.ifscCode}
                                </p>
                            </div>

                            <div className="rounded-xl border border-[#e2ecf7] bg-[#f4f8fd] px-4 py-3 min-w-0">
                                <p className="text-xs font-medium text-slate-500">
                                    UPI ID
                                </p>
                                {enterprise.bank?.upiId ? (
                                    <div className="flex items-center gap-2 mt-1">
                                        <p className="text-sm font-semibold text-[#0e2238] truncate">
                                            {enterprise.bank.upiId}
                                        </p>
                                        <button
                                            type="button"
                                            onClick={() => handleCopy("upi", enterprise.bank.upiId!)}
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
                </div>
            </div>

            {suspendModalOpen && (
                <ReasonModal
                    onClose={() => setSuspendModalOpen(false)}
                    onConfirm={handleSuspendConfirm}
                    title="Suspend Enterprise Account"
                    description={`Please provide a reason for suspending ${enterprise.name}.`}
                />
            )}

            <ConfirmationModal
                isOpen={reactivateModalOpen}
                onClose={() => setReactivateModalOpen(false)}
                onConfirm={handleReactivateConfirm}
                title="Reactivate Enterprise Account"
                message={`Are you sure you want to reactivate ${enterprise.name}?`}
                loading={actionLoading}
            />
        </div>
    );
}
