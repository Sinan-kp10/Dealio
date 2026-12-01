import type { NextFunction, Request, Response } from "express";
import { IUseCase } from "../../../../shared/application/base.usecase";
import { UnauthorizedError } from "../../../../shared/errors/app-error";
import { sendResponse } from "../../../../shared/presentation/api-response";
import { CheckoutSummaryDto, GetCheckoutInputDto } from "../../application/dto/checkout.dto";

export class PaymentController {
    constructor(
        private readonly getCheckoutSummaryUseCase: IUseCase<GetCheckoutInputDto, CheckoutSummaryDto>
    ) {}

    getCheckoutSummary = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const userId = req.auth?.userId!;

            const quotationId = String(req.params.quotationId);
            const summary = await this.getCheckoutSummaryUseCase.execute({
                quotationId,
                userId,
            });

            sendResponse(res, "Checkout details retrieved successfully", summary);
        } catch (error) {
            next(error);
        }
    };
}
