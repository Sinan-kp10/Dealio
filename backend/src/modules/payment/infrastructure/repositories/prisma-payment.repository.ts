import { prisma } from "../../../../infrastructure/database/prisma/prisma-client";
import { CheckoutSummaryDto, PaymentBasicDto } from "../../application/dto/checkout.dto";
import { CreatePaymentRecordDto } from "../../application/dto/payment.dto";
import { IPaymentRepository } from "../../domain/repositories/payment.repository";
import {
    checkoutProposalSelect,
    paymentBasicSelect,
    PaymentMapper,
} from "../mappers/payment.mapper";

export class PrismaPaymentRepository implements IPaymentRepository {
    findById = async (id: string): Promise<PaymentBasicDto | null> => {
        const payment = await prisma.payments.findUnique({
            where: { id },
            select: paymentBasicSelect,
        });

        return payment ? PaymentMapper.toBasicDto(payment) : null;
    };

    findCheckoutDetailsByQuotationId = async (quotationId: string): Promise<CheckoutSummaryDto | null> => {
        const proposal = await prisma.proposals.findFirst({
            where: {
                quotation_id: quotationId,
                status: "ACCEPTED",
                quotation: {
                    status: "ACCEPTED",
                },
            },
            select: checkoutProposalSelect,
        });

        return proposal ? PaymentMapper.toCheckoutSummaryDto(proposal) : null;
    };

    createPayment = async (data: CreatePaymentRecordDto): Promise<PaymentBasicDto> => {
        const payment = await prisma.payments.create({
            data: {
                transaction_code: data.transactionCode,
                quotation_id: data.quotationId,
                proposal_id: data.proposalId,
                customer_id: data.customerId,
                enterprise_id: data.enterpriseId,
                amount: data.amount,
                razorpay_reference_id: data.razorpayReferenceId,
            },
            select: paymentBasicSelect,
        });

        return PaymentMapper.toBasicDto(payment);
    };
}
