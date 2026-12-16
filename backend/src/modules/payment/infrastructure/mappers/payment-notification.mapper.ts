import { Prisma } from "../../../../../generated/prisma/client";
import type { PaymentNotificationContextEntity } from "../../domain/entities/payment.entity";

export const paymentNotificationSelect = {
    customer: {
        select: { name: true },
    },
    enterprise: {
        select: {
            enterprise_name: true,
            users: {
                select: { id: true },
            },
        },
    },
} satisfies Prisma.paymentsSelect;

export type PaymentNotificationRecord = Prisma.paymentsGetPayload<{select: typeof paymentNotificationSelect}>;

export class PaymentNotificationMapper {
    static toContextEntity(payment: PaymentNotificationRecord | null,adminUserId: string | undefined): PaymentNotificationContextEntity | null {
        const enterpriseUser = payment?.enterprise.users[0];
        if (!payment || !enterpriseUser || !adminUserId) {
            return null;
        }

        return {
            customerName: payment.customer.name,
            enterpriseName: payment.enterprise.enterprise_name,
            enterpriseUserId: enterpriseUser.id,
            adminUserId,
        };
    }
}
