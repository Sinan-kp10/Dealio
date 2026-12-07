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

        const currentYear = new Date().getUTCFullYear();
        const year = input.year ?? currentYear;
        const data = await this.enterpriseDashboardRepository.findDashboardData(enterpriseId, year);

        const monthlyRevenue: EnterpriseMonthlyRevenueDto[] = MONTHS.map((month) => ({
            month,
            proposalAmount: 0,
            customerPaid: 0,
        }));

        for (const proposal of data.yearlyProposals) {
            const monthIndex = proposal.createdAt.getUTCMonth();
            monthlyRevenue[monthIndex].proposalAmount += proposal.totalAmount;
            monthlyRevenue[monthIndex].customerPaid += proposal.paidAmount;
        }

        const endYear = Math.max(PLATFORM_START_YEAR, currentYear) + 2;
        const availableYears: number[] = [];
        for (let y = PLATFORM_START_YEAR; y <= endYear; y++) {
            availableYears.push(y);
        }

        return {
            summary: {
                totalRevenue: data.totalRevenue,
                completedProposals: data.completedProposals,
                proposalsSubmitted: data.proposalsSubmitted,
                pendingPayouts: data.pendingPayouts,
            },
            monthlyRevenue,
            proposalStatus: {
                completed: data.completedProposals,
                accepted: data.acceptedProposals,
                pending: data.pendingProposals,
                rejected: data.rejectedProposals,
            },
            openQuotations: data.openQuotations,
            availableYears,
        };
    };
}
