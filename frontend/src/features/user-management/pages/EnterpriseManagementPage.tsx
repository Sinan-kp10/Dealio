import { RefreshCw, Search } from "lucide-react";
import { APP_ROUTES } from "../../../constants/routes.constants";
import Pagination from "../../../components/common/pagination/Pagination";
import Select from "../../../components/common/select/Select";
import Table from "../../../components/common/table/Table";
import TableSkeleton from "../../../components/common/loading/TableSkeleton";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Enterprise, EnterpriseStatus } from "../types/enterprise-management.types";
import { handleApiError } from "../../../utils/errorHandler";
import { toast } from "react-toastify";
import ReasonModal from "../../../components/common/ReasonModal/ReasonModel";
import ConfirmationModal from "../../../components/common/confirmationModel/ConfirmationModal";
import { getEnterprise, reactivateEnterpriseAccount, suspendEnterpriseAccount } from "../service/user-management.service";
import useDebounce from "../../../hook/useDebounce";
import useCategoryStore from "../../../stores/category.store";

const PAGE_LIMIT = 5;

export function EnterpriseManagementPage() {
    const navigate = useNavigate();
    const categories = useCategoryStore((state) => state.categories);
    const [enterprise, setEnterprise] = useState<Enterprise[]>([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState<"ALL" | EnterpriseStatus>("ALL");
    const [category, setCategory] = useState("ALL");
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [loading, setLoading] = useState(true);
    const [selectedEnterprise, setSelectedEnterprise] = useState<Enterprise | null>(null);
    const [actionLoading, setActionLoading] = useState(false);
    const debouncedSearch = useDebounce(search, 500);

    useEffect(() => {
        let cancelled = false;

        const fetchEnterprise = async () => {
            setLoading(true);
            try {
                const response = await getEnterprise({
                    search: debouncedSearch.trim() || undefined,
                    status: status === "ALL" ? undefined : status,
                    category: category === "ALL" ? undefined : category,
                    page,
                    limit: PAGE_LIMIT,
                });

                if (cancelled) return;

                setEnterprise(response.data.items);
                setTotalPages(response.data.totalPages);
            } catch (error) {

                if (cancelled) return;

                handleApiError(error, "Unable to load enterprises");

            } finally {

                if (!cancelled) {
                    setLoading(false);
                }
            }
        };

        void fetchEnterprise();

        return () => {
            cancelled = true;
        };
    }, [debouncedSearch, status, category, page]);

    const handleSearchChange = (value: string) => {
        setSearch(value);
        setPage(1);
    };

    const handleStatusChange = (value: "ALL" | EnterpriseStatus) => {
        setStatus(value);
        setPage(1);
    };

    const handleCategoryChange = (value: string) => {
        setCategory(value);
        setPage(1);
    };

    const handleSuspend = async (reason: string) => {
        if (!selectedEnterprise) return;
        try {
            setActionLoading(true);
            await suspendEnterpriseAccount(selectedEnterprise.id, reason);
            toast.success("Enterprise suspended successfully");
            setEnterprise((prev) =>
                prev.map((e) =>
                    e.id === selectedEnterprise.id
                        ? { ...e, status: "SUSPENDED" }
                        : e
                )
            );
            setSelectedEnterprise(null);
        } catch (error) {
            handleApiError(error, "Unable to suspend enterprise");
        } finally {
            setActionLoading(false);
        }
    };

    const handleReactivate = async () => {
        if (!selectedEnterprise) return;
        try {
            setActionLoading(true);
            await reactivateEnterpriseAccount(selectedEnterprise.id);
            toast.success("Enterprise reactivated successfully");
            setEnterprise((prev) =>
                prev.map((e) =>
                    e.id === selectedEnterprise.id
                        ? { ...e, status: "ACTIVE" }
                        : e
                )
            );
            setSelectedEnterprise(null);
        } catch (error) {
            handleApiError(error, "Unable to reactivate enterprise");
        } finally {
            setActionLoading(false);
        }
    };

    return (
        <div className="w-full">
            <div className="mb-6">
                <h1 className="text-2xl sm:text-[1.75rem] font-bold text-[#0F1D2F] tracking-tight leading-tight m-0">
                    Enterprise Management
                </h1>
                <p className="text-slate-500 text-sm sm:text-[0.9375rem] mt-1.5 m-0">
                    Manage approved enterprises on the Dealio platform.
                </p>
            </div>

            {/* Filter and Search Bar */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
                <div className="relative flex-1 sm:flex-initial">
                    <Search size={16} className="text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                        type="search"
                        value={search}
                        onChange={(event) => handleSearchChange(event.target.value)}
                        placeholder="Search by name, email, or phone"
                        aria-label="Search enterprises"
                        className="w-full sm:w-[330px] h-10 pl-10 pr-3.5 bg-white border border-slate-200/90 rounded-lg text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#355982]/20 focus:border-[#355982] shadow-xs transition-colors [&::-webkit-search-cancel-button]:cursor-pointer"
                    />
                </div>

                <Select
                    value={status}
                    onChange={(val) => handleStatusChange(val as "ALL" | EnterpriseStatus)}
                    aria-label="Filter by status"
                    options={[
                        { label: "Status: All", value: "ALL" },
                        { label: "Status: Active", value: "ACTIVE" },
                        { label: "Status: Suspended", value: "SUSPENDED" },
                    ]}
                />

                <Select
                    value={category}
                    onChange={handleCategoryChange}
                    aria-label="Filter by category"
                    options={[
                        { label: "Category: All", value: "ALL" },
                        ...categories.map((cat) => ({
                            label: cat.name,
                            value: cat.name,
                        })),
                    ]}
                />
            </div>

            <Table
                headers={[
                    "Enterprise",
                    "Category",
                    "Phone Number",
                    { label: "Status", align: "center" },
                    { label: "Actions", align: "center" },
                ]}
                loading={loading}
                loadingRows={PAGE_LIMIT}
                skeleton={<TableSkeleton rows={PAGE_LIMIT} columns={5} />}
                isEmpty={enterprise.length === 0}
                emptyTitle="No enterprises found"
                emptyAction={
                    (debouncedSearch || status !== "ALL" || category !== "ALL") && (
                        <button
                            type="button"
                            onClick={() => {
                                setSearch("");
                                setStatus("ALL");
                                setCategory("ALL");
                                setPage(1);
                            }}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-[#204066] bg-[#edf4fb] hover:bg-[#dbe9f6] transition-colors cursor-pointer"
                        >
                            <RefreshCw size={13} />
                            <span>Reset Filters</span>
                        </button>
                    )
                }
                pagination={
                    totalPages > 0 && (
                        <Pagination
                            currentPage={page}
                            totalPages={totalPages}
                            onPageChange={setPage}
                        />
                    )
                }
            >
                {enterprise.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/60 transition-colors">
                        <td className="py-4 px-6 align-middle">
                            <div className="flex flex-col">
                                <span className="font-bold text-[#0F1D2F] text-[13.5px] whitespace-nowrap">
                                    {item.enterpriseName}
                                </span>
                                <span className="text-xs text-slate-500 whitespace-nowrap mt-0.5">
                                    {item.email}
                                </span>
                            </div>
                        </td>

                        <td className="py-4 px-6 text-sm text-slate-700 font-medium whitespace-nowrap align-middle">
                            {item.category ?? "-"}
                        </td>

                        <td className="py-4 px-6 text-sm text-slate-700 font-medium whitespace-nowrap align-middle">
                            {item.phone ?? "-"}
                        </td>

                        <td className="py-4 px-6 text-center align-middle whitespace-nowrap">
                            {item.status === "ACTIVE" ? (
                                <span className="inline-block px-3 py-1 text-xs font-semibold rounded-md bg-[#eaf8f1] text-[#22a06b]">
                                    Active
                                </span>
                            ) : (
                                <span className="inline-block px-3 py-1 text-xs font-semibold rounded-md bg-[#fef1f2] text-[#e04f5f]">
                                    Suspended
                                </span>
                            )}
                        </td>

                        <td className="py-4 px-6 text-center align-middle whitespace-nowrap">
                            <div className="flex items-center justify-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => navigate(APP_ROUTES.ADMIN.ENTERPRISE_DETAILS_PATH(item.enterpriseId))}
                                    className="px-3.5 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors shadow-2xs cursor-pointer min-w-[62px]"
                                >
                                    View
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setSelectedEnterprise(item)}
                                    disabled={actionLoading}
                                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-all cursor-pointer shadow-2xs min-w-[78px] disabled:opacity-50 disabled:cursor-not-allowed ${
                                        item.status === "ACTIVE"
                                            ? "bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300"
                                            : "bg-white border-red-200 text-[#e04f5f] hover:bg-red-50/50 hover:border-red-300"
                                    }`}
                                >
                                    {item.status === "ACTIVE" ? "Suspend" : "Reactivate"}
                                </button>
                            </div>
                        </td>
                    </tr>
                ))}
            </Table>

            {selectedEnterprise && selectedEnterprise.status === "ACTIVE" && (
                <ReasonModal
                    title="Suspend Enterprise Account"
                    description={`Provide a reason for suspending ${selectedEnterprise.enterpriseName}'s account.`}
                    onClose={() => setSelectedEnterprise(null)}
                    onConfirm={handleSuspend}
                />
            )}

            <ConfirmationModal
                isOpen={Boolean(selectedEnterprise && selectedEnterprise.status === "SUSPENDED")}
                title="Reactivate Enterprise Account"
                message={`Are you sure you want to reactivate ${selectedEnterprise?.enterpriseName}'s account?`}
                onClose={() => setSelectedEnterprise(null)}
                onConfirm={handleReactivate}
                loading={actionLoading}
            />
        </div>
    );
}

export default EnterpriseManagementPage;
