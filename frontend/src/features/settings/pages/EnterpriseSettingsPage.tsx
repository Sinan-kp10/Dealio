import { useState } from "react";
import { Link } from "react-router-dom";
import { APP_ROUTES } from "../../../constants/routes.constants";
import useAuthStore from "../../../stores/auth.store";
import { SquarePen, Lock, Plus, FileText, ShieldCheck } from "lucide-react";
import ChangeEmailModal from "../components/email/ChangeEmailModal";
import ChangePasswordModal from "../components/password/ChangePasswordModal";
import ChangePhoneModal from "../components/phone/ChangePhoneModal";

function EnterpriseSettingsPage() {
    const [isChangePasswordModalOpen, setIsChangePasswordModalOpen] = useState(false);
    const [isChangeEmailModalOpen, setIsChangeEmailModalOpen] = useState(false);
    const [isChangePhoneModalOpen, setIsChangePhoneModalOpen] = useState(false);
    const setUser = useAuthStore((state) => state.setUser);
    const currentUser = useAuthStore((state) => state.user);

    return (
        <div className="w-full space-y-6 pb-12">
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 sm:p-7 space-y-6">
                <div className="pb-5 border-b border-slate-100">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                        Account Security
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                        Manage your email address, password, and security credentials to keep your account safe.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                    <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-semibold text-slate-900">
                            Email Address
                        </p>
                        <p className="text-xs sm:text-sm text-slate-500 mt-0.5 truncate">
                        {currentUser?.email || "Not provided"}
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => setIsChangeEmailModalOpen(true)}
                        className="inline-flex items-center justify-center gap-1.5 w-full sm:w-24 px-3 py-2 border border-slate-200/90 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors shadow-2xs whitespace-nowrap shrink-0 cursor-pointer"
                    >
                        <SquarePen size={15} className="text-slate-600 shrink-0" />
                        <span>Edit</span>
                    </button>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                    <div className="min-w-0">
                        <div className="flex items-center gap-2">
                            <p className="text-xs sm:text-sm font-semibold text-slate-900">
                                Phone Number
                            </p>
                            {currentUser?.phone && (
                                currentUser.phoneVerified ? (
                                    <span className="inline-flex items-center text-[10.5px] font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                                        Verified
                                    </span>
                                ) : (
                                    <span className="inline-flex items-center text-[10.5px] font-medium text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">
                                        Unverified
                                    </span>
                                )
                            )}
                        </div>
                        <p className="text-xs sm:text-sm text-slate-500 mt-0.5 truncate">
                            {currentUser?.phone || "No phone number added"}
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => setIsChangePhoneModalOpen(true)}
                        className="inline-flex items-center justify-center gap-1.5 w-full sm:w-24 px-3 py-2 border border-slate-200/90 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors shadow-2xs whitespace-nowrap shrink-0 cursor-pointer"
                    >
                        {currentUser?.phone ? (
                            currentUser.phoneVerified ? (
                                <>
                                    <SquarePen size={15} className="text-slate-600 shrink-0" />
                                    <span>Edit</span>
                                </>
                            ) : (
                                <span>Verify</span>
                            )
                        ) : (
                            <>
                                <Plus size={15} className="text-slate-600 shrink-0" />
                                <span>Add</span>
                            </>
                        )}
                    </button>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                    <div>
                        <p className="text-xs sm:text-sm font-semibold text-slate-900">
                            Password
                        </p>
                        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                            Set a unique password to protect your account credentials.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => setIsChangePasswordModalOpen(true)}
                        className="inline-flex items-center justify-center gap-1.5 w-full sm:w-24 px-3 py-2 border border-slate-200/90 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors shadow-2xs whitespace-nowrap shrink-0 cursor-pointer"
                    >
                        <Lock size={15} className="text-slate-600 shrink-0" />
                        <span>Change</span>
                    </button>
                </div>
        </div>

            <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs space-y-4">
                <div>
                    <h2 className="text-sm sm:text-base font-bold text-slate-900">
                        Legal &amp; Policies
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                        Review Dealio&apos;s terms of service and privacy practices.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Link
                        to={APP_ROUTES.PUBLIC.TERMS_AND_CONDITIONS}
                        className="inline-flex items-center gap-2 px-4 py-2 border border-slate-200/90 rounded-xl text-xs sm:text-sm font-semibold text-[#244673] hover:bg-slate-50 transition-colors"
                    >
                        <FileText size={15} />
                        <span>Terms &amp; Conditions</span>
                    </Link>
                    <Link
                        to={APP_ROUTES.PUBLIC.PRIVACY_POLICY}
                        className="inline-flex items-center gap-2 px-4 py-2 border border-slate-200/90 rounded-xl text-xs sm:text-sm font-semibold text-[#244673] hover:bg-slate-50 transition-colors"
                    >
                        <ShieldCheck size={15} />
                        <span>Privacy Policy</span>
                    </Link>
                </div>
            </div>

        <ChangeEmailModal
            isOpen={isChangeEmailModalOpen}
            onClose={() => setIsChangeEmailModalOpen(false)}
            onSuccess={(newEmail) => {
                if (currentUser) {
                    setUser({ ...currentUser, email: newEmail });
                }
            }}
        />

        <ChangePasswordModal
            isOpen={isChangePasswordModalOpen}
            onClose={() => setIsChangePasswordModalOpen(false)}
        />

        <ChangePhoneModal
            isOpen={isChangePhoneModalOpen}
            onClose={() => setIsChangePhoneModalOpen(false)}
            onSuccess={(newPhone) => {
                if (currentUser) {
                    setUser({ ...currentUser, phone: newPhone, phoneVerified: true });
                }
            }}
            currentPhone={currentUser?.phone}
        />
        </div>
    );
}

export default EnterpriseSettingsPage;
