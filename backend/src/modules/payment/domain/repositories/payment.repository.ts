import { IBaseRepository } from "../../../../shared/domian/base.repository";
import { CheckoutSummaryDto, PaymentBasicDto } from "../../application/dto/checkout.dto";
import { CustomerPaymentHistoryQueryDto,CustomerPaymentHistoryResponseDto,} from "../../application/dto/payment-history.dto";
import { PaymentReceiptDataDto } from "../../application/dto/payment-receipt.dto";
import {
    CreatePaymentRecordDto,
    FailPaymentResponseDto,
    MarkPaymentPaidDto,
    PaymentNotificationContextDto,
    VerifyPaymentResponseDto,
} from "../../application/dto/payment.dto";

export interface IPaymentRepository extends IBaseRepository<PaymentBasicDto> {
    findCheckoutDetailsByQuotationId(quotationId: string): Promise<CheckoutSummaryDto | null>;
    createPayment(data: CreatePaymentRecordDto): Promise<PaymentBasicDto>;
    findByRazorpayReferenceId(razorpayReferenceId: string): Promise<PaymentBasicDto | null>;
    markPaymentAsPaid(data: MarkPaymentPaidDto): Promise<VerifyPaymentResponseDto>;
    markPaymentAsFailed(paymentId: string, razorpayPaymentId?: string): Promise<FailPaymentResponseDto>;
    findCustomerPaymentHistory(query: CustomerPaymentHistoryQueryDto): Promise<CustomerPaymentHistoryResponseDto>;
    findReceiptDetailsById(paymentId: string): Promise<PaymentReceiptDataDto | null>;
    findPaymentNotificationContext(paymentId: string): Promise<PaymentNotificationContextDto | null>;
}
