import { IUseCase } from "../../../../shared/application/base.usecase";
import { NotFoundError } from "../../../../shared/errors/app-error";
import { IEnterpriseDashboardRepository } from "../../domain/repositories/enterprise-dashboard.repository";
import { EnterpriseDashboardQueryDto, EnterpriseDashboardResponseDto, EnterpriseMonthlyRevenueDto } from "../dto/enterprise-dashboard.dto";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const PLATFORM_START_YEAR = 2026;

export class GetEnterpriseDashboardUseCase implements IUseCase<EnterpriseDashboardQueryDto, EnterpriseDashboardResponseDto> {
    constructor(private readonly enterpriseDashboardRepository: IEnterpriseDashboardRepository) {}

    execute = async (input: EnterpriseDashboardQueryDto): Promise<EnterpriseDashboardResponseDto> => {
        const enterpriseId = await this.enterpriseDashboardRepository.findEnterpriseIdByUserId(input.userId);
        if (!enterpriseId) {
            throw new NotFoundError("Enterprise not found");
        }

        const currentYear = new Date().getFullYear();
        const data = await this.enterpriseDashboardRepository.findDashboardData(enterpriseId, input.year);

        const monthlyRevenue: EnterpriseMonthlyRevenueDto[] = MONTHS.map((month) => ({
            month,
            proposalAmount: 0,
            customerPaid: 0,
        }));

        for (const proposal of data.yearlyProposals) {
            const monthIndex = proposal.createdAt.getMonth();
            monthlyRevenue[monthIndex].proposalAmount += proposal.totalAmount;
            monthlyRevenue[monthIndex].customerPaid += proposal.paidAmount;
        }

        const endYear = Math.max(PLATFORM_START_YEAR, currentYear) + 2;
        const availableYears: number[] = [];
        for (let y = PLATFORM_START_YEAR; y <= endYear; y++) {
            availableYears.push(y);
        }

        let totalRevenue = 0;
        let pendingPayouts = 0;
        for (const group of data.payoutGroups) {
            totalRevenue += group.amount;
            if (group.status === "PENDING") {
                pendingPayouts = group.amount;
            }
        }

        let completedProposals = 0;
        let acceptedProposals = 0;
        let pendingProposals = 0;
        let rejectedProposals = 0;
        let proposalsSubmitted = 0;

        for (const group of data.proposalGroups) {
            if (group.status !== "WITHDRAWN") {
                proposalsSubmitted += group.count;
            }
            switch (group.status) {
                case "COMPLETED":
                    completedProposals = group.count;
                    break;
                case "ACCEPTED":
                case "PAID":
                    acceptedProposals += group.count;
                    break;
                case "PENDING":
                    pendingProposals = group.count;
                    break;
                case "REJECTED":
                    rejectedProposals = group.count;
                    break;
            }
        }

        return {
            summary: {
                totalRevenue,
                completedProposals,
                proposalsSubmitted,
                pendingPayouts,
            },
            monthlyRevenue,
            proposalStatus: {
                completed: completedProposals,
                accepted: acceptedProposals,
                pending: pendingProposals,
                rejected: rejectedProposals,
            },
            openQuotations: data.openQuotations,
            availableYears,
        };
    };
}
