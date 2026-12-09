import { Prisma } from "../../../../../generated/prisma/client";
import { AdminPendingApprovalDto } from "../../application/dto/admin-dashboard.dto";

export const adminPendingApprovalSelect = {
    id: true,
    enterprise_name: true,
    created_at: true,
} satisfies Prisma.enterprisesSelect;

export type AdminPendingApprovalRecord = Prisma.enterprisesGetPayload<{select: typeof adminPendingApprovalSelect}>;

export class AdminDashboardMapper {
    static toPendingApprovalDto(record: AdminPendingApprovalRecord): AdminPendingApprovalDto {
        return {
            id: record.id,
            companyName: record.enterprise_name,
            submittedAt: record.created_at.toISOString(),
        };
    }
}
