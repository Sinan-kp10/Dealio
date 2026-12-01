import { IBaseRepository } from "../../../../shared/domian/base.repository";
import { CheckoutSummaryDto, PaymentBasicDto } from "../../application/dto/checkout.dto";

export interface IPaymentRepository extends IBaseRepository<PaymentBasicDto> {
    findCheckoutDetailsByQuotationId(quotationId: string): Promise<CheckoutSummaryDto | null>;
}
