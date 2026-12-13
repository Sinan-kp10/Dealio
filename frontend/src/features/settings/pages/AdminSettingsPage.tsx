import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Save } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "react-toastify";
import {
    platformSettingsSchema,
    type PlatformSettingsFormData,
} from "../schema/platform-settings.schema";
import {
    getAdminPlatformSettings,
    updateAdminPlatformSettings,
} from "../services/platform-settings.service";

function AdminSettingsPage() {
    const [isAiAgentEnabled, setIsAiAgentEnabled] = useState(true);
    const [isLoading, setIsLoading] = useState(true);

    const {register, handleSubmit, control, setValue, reset, formState: { errors, isDirty, isSubmitting }} = useForm<PlatformSettingsFormData>({
        resolver: zodResolver(platformSettingsSchema),
    });

    const maintenanceEnabled = useWatch({ control, name: "maintenanceEnabled" });

    useEffect(() => {
        let isMounted = true;

        const loadSettings = async () => {
            try {
                const settings = await getAdminPlatformSettings();
                if (!isMounted) return;
                reset({
                    commissionRate: String(settings.commissionRate),
                    maintenanceEnabled: settings.maintenanceEnabled,
                    maintenanceMessage: settings.maintenanceMessage ?? "",
                });
            } catch {
                toast.error("Failed to load platform settings");
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        loadSettings();

        return () => {
            isMounted = false;
        };
    }, [reset]);

    const onSubmit = async (data: PlatformSettingsFormData) => {
        try {
            const trimmedMessage = data.maintenanceMessage.trim();
            const updated = await updateAdminPlatformSettings({
                maintenanceEnabled: data.maintenanceEnabled,
                maintenanceMessage: data.maintenanceEnabled ? trimmedMessage : null,
                commissionRate: Number(data.commissionRate),
            });

            reset({
                commissionRate: String(updated.commissionRate),
                maintenanceEnabled: updated.maintenanceEnabled,
                maintenanceMessage: updated.maintenanceMessage ?? "",
            });
            toast.success("Platform settings saved successfully");
        } catch {
            toast.error("Failed to save platform settings");
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="w-full space-y-8 pb-12">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl sm:text-[1.75rem] font-bold text-[#0F1D2F] tracking-tight leading-tight m-0">
                        Platform Settings
                    </h1>
                    <p className="text-slate-500 text-sm sm:text-[0.9375rem] mt-1 m-0">
                        Manage the core settings and platform configurations used across Dealio.
                    </p>
                </div>

                <div className="flex items-center gap-3 self-start sm:self-auto">
                    <button
                        type="submit"
                        disabled={isLoading || isSubmitting || !isDirty}
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#244673] hover:bg-[#1b3659] disabled:opacity-60 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-semibold transition-colors shadow-xs cursor-pointer"
                    >
                        {isSubmitting ? (
                            <Loader2 size={16} className="animate-spin" />
                        ) : (
                            <Save size={16} />
                        )}
                        <span>{isSubmitting ? "Saving..." : "Save Changes"}</span>
                    </button>
                </div>
            </div>

            <section className="pt-6 border-t border-slate-200/80 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
                <div className="lg:col-span-4 space-y-1.5">
                    <h2 className="text-base font-bold text-[#0F1D2F] m-0">
                        Commission Settings
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed m-0">
                        Configure the platform commission percentage deducted automatically from customer payments when deals are finalized.
                    </p>
                </div>

                <div className="lg:col-span-8 w-full bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 sm:p-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                            <label
                                htmlFor="commission-rate"
                                className="block text-xs sm:text-sm font-semibold text-slate-800 mb-2"
                            >
                                Platform Commission Rate (%)
                            </label>
                            {isLoading ? (
                                <div className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 flex items-center gap-2 text-sm text-slate-400">
                                    <Loader2 size={15} className="animate-spin text-[#244673]" />
                                    <span>Loading...</span>
                                </div>
                            ) : (
                                <div className="relative">
                                    <input
                                        id="commission-rate"
                                        type="number"
                                        step="0.01"
                                        {...register("commissionRate")}
                                        className={`w-full rounded-xl border bg-white pl-3.5 pr-9 py-2.5 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 transition-all ${
                                            errors.commissionRate
                                                ? "border-red-400 focus:border-red-500 focus:ring-red-500/15"
                                                : "border-slate-200 focus:border-[#244673] focus:ring-[#244673]/15"
                                        }`}
                                    />
                                    <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400">
                                        %
                                    </span>
                                </div>
                            )}
                            {errors.commissionRate ? (
                                <p className="text-xs font-medium text-red-600 mt-2 m-0">
                                    {errors.commissionRate.message}
                                </p>
                            ) : (
                                <p className="text-xs text-slate-500 mt-2 m-0 leading-relaxed">
                                    Percentage deducted directly from customer payments on completed deals.
                                </p>
                            )}
                        </div>

                        <div>
                            <span className="block text-xs sm:text-sm font-semibold text-slate-800 mb-2">
                                Collection Model
                            </span>
                            <div className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-600 select-none">
                                Direct Customer Payment Deduction
                            </div>
                            <p className="text-xs text-slate-500 mt-2 m-0 leading-relaxed">
                                Platform automatically retains its commission directly when customer completes payment.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="pt-8 border-t border-slate-200/80 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
                <div className="lg:col-span-4 space-y-1.5">
                    <h2 className="text-base font-bold text-[#0F1D2F] m-0">
                        Maintenance Mode
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed m-0">
                        Temporarily disable platform access for updates or critical maintenance. Admin access remains active.
                    </p>
                </div>

                <div className="lg:col-span-8 w-full bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 sm:p-6 space-y-5">
                    {isLoading ? (
                        <div className="py-1.5 flex items-center justify-center gap-2 text-sm text-slate-400">
                            <Loader2 size={16} className="animate-spin text-[#244673]" />
                            <span>Loading maintenance settings...</span>
                        </div>
                    ) : (
                        <>
                            <div className="flex items-center justify-between gap-4">
                                <div>
                                    <p className="text-xs sm:text-sm font-semibold text-slate-800 m-0">
                                        Enable Maintenance Mode
                                    </p>
                                    <p className="text-xs text-slate-500 mt-0.5 m-0">
                                        {maintenanceEnabled
                                            ? "Maintenance mode is currently active. Users cannot access the platform."
                                            : "Platform is currently live and accessible to all users."}
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    role="switch"
                                    aria-checked={maintenanceEnabled}
                                    onClick={() =>
                                        setValue("maintenanceEnabled", !maintenanceEnabled, {
                                            shouldDirty: true,
                                            shouldValidate: true,
                                        })
                                    }
                                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-[#244673]/30 ${
                                        maintenanceEnabled ? "bg-[#244673]" : "bg-slate-200"
                                    }`}
                                >
                                    <span
                                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition duration-200 ease-in-out ${
                                            maintenanceEnabled ? "translate-x-5" : "translate-x-0"
                                        }`}
                                    />
                                </button>
                            </div>

                            {maintenanceEnabled && (
                                <div>
                                    <label
                                        htmlFor="maintenance-message"
                                        className="block text-xs sm:text-sm font-semibold text-slate-800 mb-2"
                                    >
                                        Maintenance Message
                                    </label>
                                    <textarea
                                        id="maintenance-message"
                                        rows={3}
                                        {...register("maintenanceMessage")}
                                        placeholder="Dealio is temporarily unavailable due to maintenance. Please try again later."
                                        className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all ${
                                            errors.maintenanceMessage
                                                ? "border-red-400 focus:border-red-500 focus:ring-red-500/15"
                                                : "border-slate-200 focus:border-[#244673] focus:ring-[#244673]/15"
                                        }`}
                                    />
                                    {errors.maintenanceMessage ? (
                                        <p className="text-xs font-medium text-red-600 mt-2 m-0">
                                            {errors.maintenanceMessage.message}
                                        </p>
                                    ) : (
                                        <p className="text-xs text-slate-500 mt-2 m-0">
                                            This message will be shown to users attempting to access the platform.
                                        </p>
                                    )}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </section>

            <section className="pt-8 border-t border-slate-200/80 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
                <div className="lg:col-span-4 space-y-1.5">
                    <h2 className="text-base font-bold text-[#0F1D2F] m-0">
                        AI Agent Settings
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed m-0">
                        Enable or disable the autonomous Dealio AI Agent across the platform to assist customers with instant quotation matching, suggestions, and deal guidance.
                    </p>
                </div>

                <div className="lg:col-span-8 w-full bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 sm:p-6 space-y-4">
                    <div className="flex items-start justify-between gap-4">
                        <div>
                            <p className="text-xs sm:text-sm font-semibold text-slate-800 m-0">
                                Enable Dealio AI Agent
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5 m-0">
                                Allow AI agents to autonomously analyze customer requests and suggest matching quotations.
                            </p>
                        </div>

                        <button
                            type="button"
                            role="switch"
                            aria-checked={isAiAgentEnabled}
                            onClick={() => setIsAiAgentEnabled((prev) => !prev)}
                            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-[#244673]/30 ${
                                isAiAgentEnabled ? "bg-[#244673]" : "bg-slate-200"
                            }`}
                        >
                            <span
                                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition duration-200 ease-in-out ${
                                    isAiAgentEnabled ? "translate-x-5" : "translate-x-0"
                                }`}
                            />
                        </button>
                    </div>

                    <div
                        className={`rounded-xl border px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                            isAiAgentEnabled
                                ? "bg-[#edf4fb] border-[#dce8f5] text-[#204066]"
                                : "bg-slate-50 border-slate-200 text-slate-600"
                        }`}
                    >
                        {isAiAgentEnabled ? (
                            <>
                                <span className="font-semibold">AI Agent is Active:</span> Conversational assistance, and automated proposal insights are currently enabled for all users.
                            </>
                        ) : (
                            <>
                                <span className="font-semibold">AI Agent is Paused:</span> Automated quotation matching and AI assistance are currently disabled.
                            </>
                        )}
                    </div>
                </div>
            </section>
        </form>
    );
}

export default AdminSettingsPage;