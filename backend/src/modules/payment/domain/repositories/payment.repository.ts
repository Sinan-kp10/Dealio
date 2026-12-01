import { IBaseRepository } from "../../../../shared/domian/base.repository";
import { CheckoutSummaryDto, PaymentBasicDto } from "../../application/dto/checkout.dto";
import {CreatePaymentRecordDto,MarkPaymentPaidDto,VerifyPaymentResponseDto,} from "../../application/dto/payment.dto";

export interface IPaymentRepository extends IBaseRepository<PaymentBasicDto> {
    findCheckoutDetailsByQuotationId(quotationId: string): Promise<CheckoutSummaryDto | null>;
    createPayment(data: CreatePaymentRecordDto): Promise<PaymentBasicDto>;
    findByRazorpayReferenceId(razorpayReferenceId: string): Promise<PaymentBasicDto | null>;
    markPaymentAsPaid(data: MarkPaymentPaidDto): Promise<VerifyPaymentResponseDto>;
}
