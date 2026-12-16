import { ShieldAlert, AlertCircle, LogIn } from "lucide-react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { APP_ROUTES } from "../constants/routes.constants";

export default function AccountSuspendedPage() {
    const location = useLocation();

    const state = location.state as {reason?: string } | null
    if(!state?.reason){
        return <Navigate to={APP_ROUTES.AUTH.LOGIN} replace />
    }
    const reason = state.reason

    return (
        <div className="min-h-screen w-full flex flex-col justify-between bg-[var(--bg-canvas)] text-[var(--text-headline)]">
            <header className="w-full px-6 sm:px-10 md:px-14 lg:px-16 py-6 flex items-center justify-between">
                <Link
                    to={APP_ROUTES.PUBLIC.HOME}
                    className="flex items-center no-underline group"
                    aria-label="Dealio home"
                >
                    <img
                        src="/dealio-logo.png"
                        alt="Dealio"
                        className="h-8 sm:h-9 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                </Link>
            </header>

            <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-8 sm:py-12 text-center max-w-xl mx-auto w-full">
                <div
                    className="w-16 h-16 rounded-2xl bg-[var(--color-danger-bg)] border border-[var(--color-danger)]/20 flex items-center justify-center mb-6 shadow-xs"
                    aria-hidden="true"
                >
                    <ShieldAlert className="w-8 h-8 text-[var(--color-danger)]" strokeWidth={2.2} />
                </div>

                <h1 className="text-2xl sm:text-3xl md:text-[2.2rem] font-extrabold text-[var(--color-dark)] tracking-tight leading-tight m-0">
                    Your Account Has Been Suspended
                </h1>

                <p className="mt-3 text-sm sm:text-base text-[var(--text-muted)] font-normal leading-relaxed m-0 whitespace-nowrap">
                    An administrator has suspended your access to this Dealio account.
                </p>

                <div className="mt-7 w-full bg-[var(--bg-surface)] rounded-xl border border-[var(--color-border)] p-5 text-left shadow-xs">
                    <div className="flex items-center gap-2 mb-2">
                        <AlertCircle size={15} className="text-[var(--color-danger)] shrink-0" strokeWidth={2.4} aria-hidden="true" />
                        <span className="text-[11px] sm:text-xs font-bold tracking-wider uppercase text-[var(--color-danger)]">
                            Reason for Suspension
                        </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--text-body)] leading-relaxed m-0 font-normal">
                        {reason}
                    </p>
                </div>

                <Link
                    to={APP_ROUTES.AUTH.LOGIN}
                    className="mt-7 inline-flex items-center justify-center gap-2 px-6 py-2.5 sm:py-3 bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] active:bg-[var(--color-primary-active)] text-white text-sm sm:text-[15px] font-semibold rounded-lg shadow-[0_4px_12px_rgba(53,89,130,0.26)] hover:shadow-[0_6px_18px_rgba(53,89,130,0.34)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
                >
                    <LogIn size={16} strokeWidth={2.2} aria-hidden="true" />
                    <span>Back to Login</span>
                </Link>
            </main>

            <footer
                className="w-full px-6 sm:px-10 md:px-14 lg:px-16 py-5 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs sm:text-[13.5px] text-[var(--text-muted)]"
                role="contentinfo"
            >
                <p className="m-0 text-center sm:text-left">
                    &copy; 2026 Dealio. All rights reserved.
                </p>
                <div className="flex items-center gap-6 sm:gap-8">
                    <Link to={APP_ROUTES.PUBLIC.PRIVACY_POLICY} className="text-[var(--text-muted)] hover:text-[var(--color-dark)] transition-colors duration-150">
                        Privacy Policy
                    </Link>
                    <Link to={APP_ROUTES.PUBLIC.TERMS_AND_CONDITIONS} className="text-[var(--text-muted)] hover:text-[var(--color-dark)] transition-colors duration-150">
                        Terms &amp; Conditions
                    </Link>
                </div>
            </footer>
        </div>
    );
}
