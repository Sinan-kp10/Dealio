import { prisma } from "../../../../infrastructure/database/prisma/prisma-client";
import type {
    CustomerDetailsEntity,
    CustomerListFiltersData,
    CustomerListItemEntity,
    EnterpriseDetailsEntity,
    EnterpriseListFiltersData,
    PaginatedCustomerEntity,
    PaginatedEnterprisesEntity,
} from "../../domain/entities/user-management.entity";
import { IUserManagementRepository } from "../../domain/repositories/user-management.repository";
import {
    CustomerDetailsMapper,
    customerDetailsSelect,
    customerPaymentSelect,
    customerQuotationSelect,
} from "../mappers/customer-details.mapper";
import { customerListSelect, CustomerManagementMapper } from "../mappers/customer-management.mapper";
import { EnterpriseDetailsMapper, enterpriseDetailsSelect } from "../mappers/enterprise-details.mapper";
import { enterpriseListSelect, EnterpriseManagementMapper } from "../mappers/enterprise-managemant.mapper";


export class PrismaUserManagementRepository implements IUserManagementRepository {

    findById = async (id : string) : Promise<CustomerListItemEntity | null> => {

        const user = await prisma.users.findUnique({
            where : {id},
            select : customerListSelect
        })

        return user ? CustomerManagementMapper.toEntity(user) : null
    }

    findCustomers = async(filters: CustomerListFiltersData): Promise<PaginatedCustomerEntity> => {

        const DEFAULT_LIMIT = 5;

        const {search, status, page, limit } = filters
        const searchTerm = search?.trim()

        const where = {
            role: "CUSTOMER" as const,
            ...(status ? {status} : {}),
            ...(searchTerm ? {
                OR : [
                    {
                        name: {
                            contains: searchTerm,
                            mode: "insensitive" as const,
                        },
                    },
                    {
                        email: {
                            contains: searchTerm,
                            mode: "insensitive" as const,
                        },
                    },
                    {
                        phone: {
                            contains: searchTerm,
                            mode: "insensitive" as const,
                        },
                    },
                ]
                
            }: {})
        }

        const [users, total] = await Promise.all([
            prisma.users.findMany({
                where,
                skip: (page - 1) * (limit || DEFAULT_LIMIT),
                take: limit,
                orderBy: { created_at: "desc" },
                select: customerListSelect,
            }),
            prisma.users.count({ where }),
        ]);

        return {
            items : users.map(CustomerManagementMapper.toEntity),
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        }
    }

    findEnterprises = async (filters: EnterpriseListFiltersData): Promise<PaginatedEnterprisesEntity> => {

        const DEFAULT_LIMIT = 5
        const {search, status, category, page, limit} = filters
        const searchTerm = search?.trim()

        const where = {
            status: "VERIFIED" as const,

            users: {
                some: {
                    role: "ENTERPRISE_MANAGER" as const,
                    ...(status ? { status } : {}),
                },
            },

            ...(category
                ? {
                    category: {
                        is: {
                            name: {
                                equals: category,
                                mode: "insensitive" as const,
                            },
                        },
                    },
                }
            : {}),

            ...(searchTerm
                ? {
                    OR: [
                        {
                            enterprise_name: {
                                contains: searchTerm,
                                mode: "insensitive" as const,
                            },
                        },
                        {
                            users: {
                                some: {
                                    role: "ENTERPRISE_MANAGER" as const,
                                    OR: [
                                        {
                                            name: {
                                                contains: searchTerm,
                                                mode: "insensitive" as const,
                                            },
                                        },
                                        {
                                            email: {
                                                contains: searchTerm,
                                                mode: "insensitive" as const,
                                            },
                                        },
                                        {
                                            phone: {
                                                contains: searchTerm,
                                                mode: "insensitive" as const,
                                            },
                                        },
                                    ],
                                },
                            },
                        },
                    ],
                }
            : {}),
        };

        const [enterprises, total] = await Promise.all([
            prisma.enterprises.findMany({
                where,
                skip: (page - 1) * limit,
                take: limit,
                orderBy: { created_at: "desc" },
                select: enterpriseListSelect,
            }),
            prisma.enterprises.count({ where }),
        ]);

        return {
            items: enterprises.map(EnterpriseManagementMapper.toEntity),
            page,
            limit: limit || DEFAULT_LIMIT,
            totalPages: Math.ceil(total / limit),
        };

    }

    suspendAccount = async(accountId: string, reason: string): Promise<void> => {

        await prisma.users.update({
            where : { id : accountId },
            data : {
                status : "SUSPENDED",
                suspended_at : new Date(),
                suspension_reason: reason,
            }
        });

    }

    reactivateAccount = async (accountId: string): Promise<void> => {

        await prisma.users.update({
            where : { id : accountId },
            data : {
                status : "ACTIVE",
                suspended_at : null,
                suspension_reason: null,
            }
        });

    }

    findEnterpriseDetailsById = async (enterpriseId: string): Promise<EnterpriseDetailsEntity | null> => {
        const [enterprise, totalProposalsCreated, totalProposalsAccepted, payoutTotals] = await Promise.all([
            prisma.enterprises.findUnique({
                where: { id: enterpriseId },
                select: enterpriseDetailsSelect,
            }),
            prisma.proposals.count({
                where: { enterprise_id: enterpriseId },
            }),
            prisma.proposals.count({
                where: {
                    enterprise_id: enterpriseId,
                    status: { notIn: ["PENDING", "REJECTED"] },
                },
            }),
            prisma.enterprise_payouts.aggregate({
                where: { enterprise_id: enterpriseId },
                _sum: { enterprise_payable: true },
            }),
        ]);

        if (!enterprise) {
            return null;
        }

        return EnterpriseDetailsMapper.toEntity(enterprise, {
            totalProposalsCreated,
            totalProposalsAccepted,
            completedDealValue: Number(payoutTotals._sum.enterprise_payable ?? 0),
        });
    };

    findCustomerDetailsById = async (customerId: string): Promise<CustomerDetailsEntity | null> => {
        const [
            customer,
            totalQuotationsRequested,
            totalQuotationsCompleted,
            paidTotals,
            recentQuotations,
            recentPayments,
        ] = await Promise.all([
            prisma.users.findUnique({
                where: { id: customerId, role: "CUSTOMER" },
                select: customerDetailsSelect,
            }),
            prisma.quotation_requests.count({
                where: { customer_id: customerId },
            }),
            prisma.quotation_requests.count({
                where: { customer_id: customerId, status: "COMPLETED" },
            }),
            prisma.payments.aggregate({
                where: { customer_id: customerId, status: "PAID" },
                _sum: { amount: true },
            }),
            prisma.quotation_requests.findMany({
                where: { customer_id: customerId },
                take: 3,
                orderBy: { created_at: "desc" },
                select: customerQuotationSelect,
            }),
            prisma.payments.findMany({
                where: { customer_id: customerId },
                take: 3,
                orderBy: { created_at: "desc" },
                select: customerPaymentSelect,
            }),
        ]);

        if (!customer) {
            return null;
        }

        return {
            ...CustomerDetailsMapper.toEntity(customer),
            stats: {
                totalQuotationsRequested,
                totalQuotationsCompleted,
                totalPaidAmount: Number(paidTotals._sum.amount ?? 0),
            },
            recentQuotations: recentQuotations.map(CustomerDetailsMapper.toQuotationEntity),
            recentPayments: recentPayments.map(CustomerDetailsMapper.toPaymentEntity),
        };
    };
}
