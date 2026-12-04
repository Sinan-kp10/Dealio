import { Prisma } from "../../../../../generated/prisma/client";
import {
    CustomerDetailsPaymentDto,
    CustomerDetailsQuotationDto,
    CustomerDetailsResponseDto,
} from "../../application/dto/customer-details.dto";

export const customerDetailsSelect = {
    id: true,
    name: true,
    email: true,
    profile_picture_key: true,
    phone: true,
    phone_verified: true,
    status: true,
    suspension_reason: true,
    created_at: true,
} satisfies Prisma.usersSelect;

export const customerQuotationSelect = {
    id: true,
    quotation_code: true,
    status: true,
    created_at: true,
} satisfies Prisma.quotation_requestsSelect;

export const customerPaymentSelect = {
    id: true,
    transaction_code: true,
    amount: true,
    status: true,
    created_at: true,
} satisfies Prisma.paymentsSelect;

export type CustomerDetailsRecord = Prisma.usersGetPayload<{ select: typeof customerDetailsSelect }>;
export type CustomerQuotationRecord = Prisma.quotation_requestsGetPayload<{select: typeof customerQuotationSelect}>;
export type CustomerPaymentRecord = Prisma.paymentsGetPayload<{ select: typeof customerPaymentSelect }>;

export class CustomerDetailsMapper {
    static toDto(record: CustomerDetailsRecord): Omit<CustomerDetailsResponseDto, "stats" | "recentQuotations" | "recentPayments"> {
        return {
            id: record.id,
            name: record.name,
            email: record.email,
            avatarUrl: record.profile_picture_key,
            phone: record.phone,
            isPhoneVerified: record.phone_verified,
            status: record.status as "ACTIVE" | "SUSPENDED",
            suspensionReason: record.suspension_reason,
            createdAt: record.created_at.toISOString(),
        };
    }

    static toQuotationDto(q: CustomerQuotationRecord): CustomerDetailsQuotationDto {
        return {
            id: q.id,
            quotationCode: q.quotation_code,
            status: q.status,
            createdAt: q.created_at.toISOString(),
        };
    }

    static toPaymentDto(p: CustomerPaymentRecord): CustomerDetailsPaymentDto {
        return {
            id: p.id,
            transactionCode: p.transaction_code,
            amount: Number(p.amount),
            status: p.status,
            createdAt: p.created_at.toISOString(),
        };
    }
}
