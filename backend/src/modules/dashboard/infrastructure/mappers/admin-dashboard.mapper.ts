import { Prisma } from "../../../../../generated/prisma/client";
import type { AdminDashboardDataEntity } from "../../domain/entities/admin-dashboard.entity";

export const adminPendingApprovalSelect = {
    id: true,
    enterprise_name: true,
    created_at: true,
} satisfies Prisma.enterprisesSelect;

export type AdminPendingApprovalRecord = Prisma.enterprisesGetPayload<{select: typeof adminPendingApprovalSelect}>;

export class AdminDashboardMapper {
    static toPendingApprovalEntity(record: AdminPendingApprovalRecord): AdminDashboardDataEntity["pendingApprovals"][number] {
        return {
            id: record.id,
            companyName: record.enterprise_name,
            submittedAt: record.created_at.toISOString(),
        };
    }
}
