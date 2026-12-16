import { useEffect, useState } from "react";
import { MessageSquareText } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { APP_ROUTES } from "../constants/routes.constants";
import FullPageSpinner from "../components/common/loading/FullPageSpinner";
import { getMaintenanceStatus } from "../services/maintainance.service";

const DEFAULT_MAINTENANCE_MESSAGE =
    "Dealio is temporarily unavailable due to maintenance. Please check back shortly.";

export default function MaintenancePage() {
    const navigate = useNavigate();
    const [message, setMessage] = useState("");
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;

        const fetchStatus = async () => {
            try {
                const status = await getMaintenanceStatus();
                if (!isMounted) return;

                if (!status.enabled) {
                    navigate(APP_ROUTES.AUTH.LOGIN, { replace: true });
                    return;
                }

                setMessage(status.message?.trim() || DEFAULT_MAINTENANCE_MESSAGE);
            } catch {
                if (isMounted) {
                    setMessage(DEFAULT_MAINTENANCE_MESSAGE);
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        fetchStatus();

        return () => {
            isMounted = false;
        };
    }, [navigate]);

    if (isLoading) {
        return <FullPageSpinner />;
    }

    return (
        <div className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#F4F7FB] text-[#0F1D2F]">
            {/* Subtle ambient background accents */}
            <div
                className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 rounded-full bg-[#244673]/[0.05] blur-3xl"
                aria-hidden="true"
            />
            <div
                className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-[#3b82f6]/[0.06] blur-3xl"
                aria-hidden="true"
            />

            {/* Header */}
            <header className="relative z-10 w-full px-6 sm:px-10 md:px-14 lg:px-16 py-6 flex items-center justify-between">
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

                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/80 shadow-2xs text-xs font-semibold text-[#244673]">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
                    </span>
                    <span>Maintenance Mode</span>
                </div>
            </header>

            {/* Main Content */}
            <main
                className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 sm:px-8 py-8 sm:py-12 text-center w-full max-w-xl mx-auto space-y-6"
                role="main"
            >
                {/* Interlocking Spinning Gears Illustration */}
                <div className="mx-auto w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center" aria-hidden="true">
                    <svg
                        viewBox="0 0 120 120"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-full h-full"
                    >
                        {/* Top-Center Medium Blue Gear (clockwise) */}
                        <g className="origin-[66px_34px] animate-[spin_10s_linear_infinite]">
                            <path
                                d="M66 10L70 15.5C72.2 16 74.2 16.8 76 18L82 15.2L86.8 20L84 26C85.2 27.8 86 29.8 86.5 32L92 36L90.2 42.5L83.8 43.2C82.8 45.2 81.4 47 79.8 48.5L81.5 54.8L75.8 58L70.5 53.8C68.4 54.4 66.2 54.6 64 54.4L59.5 59.2L53.3 56.8L54.2 50.4C52.3 49.2 50.7 47.6 49.5 45.8L43.2 47L40.4 40.8L45.4 36.6C45.1 34.4 45.2 32.2 45.8 30.1L41.4 25.2L44.6 19.4L50.8 21.2C52.3 19.6 54.1 18.2 56.1 17.2L55.6 10.8L62.2 9.4L66 10Z"
                                fill="#5677A6"
                            />
                            <circle cx="66" cy="34" r="10.5" fill="#FFFFFF" />
                        </g>

                        {/* Bottom-Left Dark Navy Gear (counter-clockwise) */}
                        <g className="origin-[40px_78px] animate-[spin_9s_linear_infinite_reverse]">
                            <path
                                d="M40 55L43.8 60.2C45.9 60.7 47.8 61.5 49.5 62.6L55.2 59.9L59.8 64.5L57.1 70.2C58.2 71.9 59 73.8 59.5 75.9L64.8 79.7L63 86L56.8 86.7C55.9 88.6 54.6 90.3 53 91.7L54.7 97.7L49.2 100.8L44.2 96.8C42.2 97.4 40.1 97.6 38 97.4L33.7 102L27.8 99.7L28.7 93.6C26.9 92.4 25.4 90.9 24.2 89.2L18.2 90.3L15.5 84.4L20.3 80.4C20 78.3 20.1 76.2 20.7 74.2L16.5 69.5L19.6 64L25.5 65.7C26.9 64.2 28.6 62.9 30.5 61.9L30.1 55.8L36.4 54.5L40 55Z"
                                fill="#1B365D"
                            />
                            <circle cx="40" cy="78" r="9.5" fill="#FFFFFF" />
                        </g>

                        {/* Bottom-Right Light Blue Gear (clockwise) */}
                        <g className="origin-[86px_74px] animate-[spin_7s_linear_infinite]">
                            <path
                                d="M86 58L88.8 61.8C90.3 62.2 91.7 62.8 93 63.6L97.2 61.6L100.5 65L98.5 69.2C99.3 70.5 99.9 71.9 100.3 73.4L104.2 76.2L102.9 80.8L98.3 81.3C97.6 82.7 96.7 84 95.5 85L96.8 89.4L92.8 91.7L89.1 88.8C87.6 89.2 86.1 89.4 84.5 89.2L81.4 92.6L77 90.9L77.7 86.4C76.4 85.5 75.3 84.4 74.4 83.2L70 84L68 79.7L71.5 76.8C71.3 75.2 71.4 73.7 71.8 72.2L68.7 68.8L71 64.7L75.4 66C76.4 64.9 77.7 63.9 79.1 63.2L78.8 58.7L83.4 57.7L86 58Z"
                                fill="#BFD8FA"
                            />
                            <circle cx="86" cy="74" r="6.8" fill="#FFFFFF" />
                        </g>
                    </svg>
                </div>

                {/* Title & Subtitle */}
                <div className="space-y-2.5">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0F1D2F] tracking-tight leading-tight m-0">
                        Platform Under Maintenance
                    </h1>
                    <p className="text-sm sm:text-[15px] text-slate-500 leading-relaxed max-w-md mx-auto m-0">
                        Our platform is currently undergoing maintenance. Everything will be back online shortly.
                    </p>
                </div>

                {/* Message Box */}
                <div className="w-full rounded-2xl bg-white border border-slate-200/80 border-l-4 border-l-[#244673] p-4 sm:p-5 text-left space-y-1.5 shadow-xs">
                    <div className="flex items-center gap-2 text-[#244673]">
                        <MessageSquareText size={15} strokeWidth={2.2} aria-hidden="true" />
                        <span className="text-xs font-bold uppercase tracking-wider">
                            Update from Dealio
                        </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed m-0">
                        {message}
                    </p>
                </div>

            </main>

            {/* Footer */}
            <footer
                className="relative z-10 w-full px-6 sm:px-10 md:px-14 lg:px-16 py-5 sm:py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-[13px] text-slate-500"
                role="contentinfo"
            >
                <p className="m-0 text-center sm:text-left">
                    &copy; 2026 Dealio. All rights reserved.
                </p>
                <div className="flex items-center gap-6">
                    <Link
                        to={APP_ROUTES.PUBLIC.PRIVACY_POLICY}
                        className="text-slate-500 hover:text-[#0F1D2F] transition-colors"
                    >
                        Privacy Policy
                    </Link>
                    <Link
                        to={APP_ROUTES.PUBLIC.TERMS_AND_CONDITIONS}
                        className="text-slate-500 hover:text-[#0F1D2F] transition-colors"
                    >
                        Terms &amp; Conditions
                    </Link>
                </div>
            </footer>
        </div>
    );
}