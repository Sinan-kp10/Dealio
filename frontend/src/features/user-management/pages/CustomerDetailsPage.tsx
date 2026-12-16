import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { APP_ROUTES } from "../../../constants/routes.constants";
import {AlertTriangle,ArrowLeft,Ban,Calendar,CheckCircle2,FileText,IndianRupee,Mail,Phone,RotateCcw,ShieldCheck,} from "lucide-react";
import { toast } from "react-toastify";
import { StatusBadge } from "../../../components/common/badge/StatusBadge";
import ConfirmationModal from "../../../components/common/confirmationModel/ConfirmationModal";
import ReasonModal from "../../../components/common/ReasonModal/ReasonModel";
import { formatDate } from "../../../utils/dateFormatter";
import { handleApiError } from "../../../utils/errorHandler";
import { formatCount } from "../../../utils/numberFormatter";
import { CustomerDetailsSkeleton } from "../components/CustomerDetailsSkeleton";
import {getCustomerDetails,reactivateCustomerAccount,suspendCustomerAccount,} from "../service/user-management.service";
import type { CustomerDetails } from "../types/customer-details.types";

export default function CustomerDetailsPage() {
    const navigate = useNavigate();
    const { customerId } = useParams<{ customerId: string }>();
    const [customer, setCustomer] = useState<CustomerDetails | null>(null);
    const [loading, setLoading] = useState(true);
    const [suspendModalOpen, setSuspendModalOpen] = useState(false);
    const [reactivateModalOpen, setReactivateModalOpen] = useState(false);
    const [actionLoading, setActionLoading] = useState(false);

    useEffect(() => {
        if (!customerId) return;

        let cancelled = false;
        const fetchDetails = async () => {
            setLoading(true);
            try {
                const data = await getCustomerDetails(customerId);
                if (!cancelled) {
                    setCustomer(data);
                }
            } catch (error) {
                if (!cancelled) {
                    handleApiError(error, "Failed to load customer details");
                    navigate(APP_ROUTES.ADMIN.CUSTOMERS);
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
    }, [customerId, navigate]);

    const handleSuspendConfirm = async (reason: string) => {
        if (!customer) return;
        try {
            setActionLoading(true);
            await suspendCustomerAccount(customer.id, reason);
            setCustomer((prev) =>
                prev ? { ...prev, status: "SUSPENDED", suspensionReason: reason } : prev
            );
            setSuspendModalOpen(false);
            toast.success("Customer account suspended successfully");
        } catch (error) {
            handleApiError(error, "Failed to suspend customer account");
        } finally {
            setActionLoading(false);
        }
    };

    const handleReactivateConfirm = async () => {
        if (!customer) return;
        try {
            setActionLoading(true);
            await reactivateCustomerAccount(customer.id);
            setCustomer((prev) =>
                prev ? { ...prev, status: "ACTIVE", suspensionReason: null } : prev
            );
            setReactivateModalOpen(false);
            toast.success("Customer account reactivated successfully");
        } catch (error) {
            handleApiError(error, "Failed to reactivate customer account");
        } finally {
            setActionLoading(false);
        }
    };

    if (loading || !customer) {
        return <CustomerDetailsSkeleton />;
    }

    return (
        <div className="w-full space-y-5 pb-12">
            <button
                type="button"
                onClick={() => navigate(APP_ROUTES.ADMIN.CUSTOMERS)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#244673] transition-colors cursor-pointer"
            >
                <ArrowLeft size={16} />
                <span>Back to Customers</span>
            </button>

            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
                <div className="px-5 py-5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4 min-w-0">
                        <div className="w-12 h-12 rounded-full bg-[#2f5581] flex items-center justify-center text-white shrink-0 shadow-xs overflow-hidden">
                            {customer.avatarUrl ? (
                                <img
                                    src={customer.avatarUrl}
                                    alt={customer.name}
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
                                    {customer.name}
                                </h1>
                                <span
                                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                                        customer.status === "ACTIVE"
                                            ? "bg-emerald-50 text-emerald-700 border-emerald-200/80"
                                            : "bg-rose-50 text-rose-700 border-rose-200/80"
                                    }`}
                                >
                                    <CheckCircle2 size={12} />
                                    {customer.status === "ACTIVE" ? "Active" : "Suspended"}
                                </span>
                            </div>
                            <p className="text-xs sm:text-sm text-slate-500 mt-0.5 inline-flex items-center gap-1.5 truncate">
                                <Mail size={13} className="text-slate-400 shrink-0" />
                                {customer.email}
                            </p>
                        </div>
                    </div>

                    {customer.status === "ACTIVE" ? (
                        <button
                            type="button"
                            onClick={() => setSuspendModalOpen(true)}
                            className="self-start sm:self-center inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200/80 text-xs font-semibold transition-colors cursor-pointer shrink-0"
                        >
                            <Ban size={13} />
                            <span>Suspend Customer</span>
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={() => setReactivateModalOpen(true)}
                            className="self-start sm:self-center inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200/80 text-xs font-semibold transition-colors cursor-pointer shrink-0"
                        >
                            <RotateCcw size={13} />
                            <span>Reactivate Customer</span>
                        </button>
                    )}
                </div>

                {customer.status === "SUSPENDED" && customer.suspensionReason && (
                    <div className="mx-5 sm:mx-6 mb-4 flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-50/80 border border-rose-200/80 text-rose-800">
                        <AlertTriangle size={16} className="text-rose-600 shrink-0 mt-0.5" />
                        <div className="text-xs sm:text-sm">
                            <span className="font-semibold">Suspension Reason: </span>
                            <span>{customer.suspensionReason}</span>
                        </div>
                    </div>
                )}

                <div className="px-5 py-4 sm:px-6 bg-slate-50/70 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <p className="text-xs sm:text-[13px] font-semibold text-slate-600">
                            Phone Number
                        </p>
                        <div className="flex flex-wrap items-center gap-2 mt-1">
                            <p className="text-sm font-semibold text-slate-800 inline-flex items-center gap-1.5">
                                <Phone size={14} className="text-slate-400" />
                                {customer.phone || "Not provided"}
                            </p>
                            {customer.phone && (
                                <span
                                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
                                        customer.isPhoneVerified
                                            ? "bg-emerald-50 text-emerald-700 border-emerald-200/80"
                                            : "bg-amber-50 text-amber-700 border-amber-200/80"
                                    }`}
                                >
                                    <ShieldCheck size={11} />
                                    {customer.isPhoneVerified ? "Verified" : "Not Verified"}
                                </span>
                            )}
                        </div>
                    </div>

                    <div>
                        <p className="text-xs sm:text-[13px] font-semibold text-slate-600">
                            Account Created
                        </p>
                        <p className="text-sm font-semibold text-slate-800 mt-1 inline-flex items-center gap-1.5">
                            <Calendar size={14} className="text-slate-400" />
                            {formatDate(customer.createdAt)}
                        </p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#edf4fb] border border-[#dce8f5] flex items-center justify-center text-[#244673] shrink-0">
                        <FileText size={20} />
                    </div>
                    <div>
                        <p className="text-xs sm:text-[13px] font-semibold text-slate-600">
                            Total Quotations Requested
                        </p>
                        <p className="text-2xl font-bold text-[#0e2238] mt-0.5">
                            {formatCount(customer.stats?.totalQuotationsRequested ?? 0)}
                        </p>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200/70 flex items-center justify-center text-emerald-600 shrink-0">
                        <CheckCircle2 size={20} />
                    </div>
                    <div>
                        <p className="text-xs sm:text-[13px] font-semibold text-slate-600">
                            Total Quotations Completed
                        </p>
                        <p className="text-2xl font-bold text-[#0e2238] mt-0.5">
                            {formatCount(customer.stats?.totalQuotationsCompleted ?? 0)}
                        </p>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 flex items-center gap-4">
                    <div className="w-11 h-11 rounded-xl bg-[#edf4fb] border border-[#dce8f5] flex items-center justify-center text-[#244673] shrink-0">
                        <IndianRupee size={20} />
                    </div>
                    <div>
                        <p className="text-xs sm:text-[13px] font-semibold text-slate-600">
                            Total Paid Amount
                        </p>
                        <p className="text-2xl font-bold text-[#0e2238] mt-0.5">
                            ₹{(customer.stats?.totalPaidAmount ?? 0).toLocaleString("en-IN")}
                        </p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
                    <div className="px-6 py-3.5 bg-slate-50/90 text-[#0e2238] border-b border-slate-200/80 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                            <FileText size={18} className="text-[#244673]" />
                            <h2 className="text-sm sm:text-base font-bold">Recent Quotations</h2>
                        </div>
                        <span className="text-xs font-semibold text-slate-500">Latest 3</span>
                    </div>

                    {customer.recentQuotations?.length ? (
                        <div className="divide-y divide-slate-100">
                            {customer.recentQuotations.map((q) => (
                                <div
                                    key={q.id}
                                    className="px-6 py-4 flex items-center justify-between gap-4"
                                >
                                    <div className="min-w-0">
                                        <p className="text-sm font-bold text-[#0e2238] truncate">
                                            {q.quotationCode}
                                        </p>
                                        <p className="text-xs text-slate-500 mt-0.5">
                                            {formatDate(q.createdAt)}
                                        </p>
                                    </div>
                                    <StatusBadge status={q.status} />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="px-6 py-10 text-center text-sm text-slate-400">
                            No quotations requested yet.
                        </div>
                    )}
                </div>

                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
                    <div className="px-6 py-3.5 bg-slate-50/90 text-[#0e2238] border-b border-slate-200/80 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                            <IndianRupee size={18} className="text-[#244673]" />
                            <h2 className="text-sm sm:text-base font-bold">Recent Payments</h2>
                        </div>
                        <span className="text-xs font-semibold text-slate-500">Latest 3</span>
                    </div>

                    {customer.recentPayments?.length ? (
                        <div className="divide-y divide-slate-100">
                            {customer.recentPayments.map((p) => (
                                <div
                                    key={p.id}
                                    className="px-6 py-4 flex items-center justify-between gap-4"
                                >
                                    <div className="min-w-0">
                                        <p className="text-sm font-bold text-[#0e2238] truncate">
                                            {p.transactionCode}
                                        </p>
                                        <p className="text-xs text-slate-500 mt-0.5">
                                            {formatDate(p.createdAt)}
                                        </p>
                                    </div>
                                    <div className="text-right shrink-0">
                                        <p className="text-sm font-bold text-[#0e2238]">
                                            ₹{p.amount.toLocaleString("en-IN")}
                                        </p>
                                        <StatusBadge status={p.status} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="px-6 py-10 text-center text-sm text-slate-400">
                            No payments made yet.
                        </div>
                    )}
                </div>
            </div>

            {suspendModalOpen && (
                <ReasonModal
                    onClose={() => setSuspendModalOpen(false)}
                    onConfirm={handleSuspendConfirm}
                    title="Suspend Customer Account"
                    description={`Please provide a reason for suspending ${customer.name}.`}
                />
            )}

            <ConfirmationModal
                isOpen={reactivateModalOpen}
                onClose={() => setReactivateModalOpen(false)}
                onConfirm={handleReactivateConfirm}
                title="Reactivate Customer Account"
                message={`Are you sure you want to reactivate ${customer.name}?`}
                loading={actionLoading}
            />
        </div>
    );
}
