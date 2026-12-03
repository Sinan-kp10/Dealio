import type { NextFunction, Request, Response } from "express";
import { IUseCase } from "../../../../shared/application/base.usecase";
import { HttpStatusCode } from "../../../../shared/enums/http-status-code.enum";
import { UnauthorizedError } from "../../../../shared/errors/app-error";
import { sendResponse } from "../../../../shared/presentation/api-response";
import { CheckoutSummaryDto, GetCheckoutInputDto } from "../../application/dto/checkout.dto";
import {CustomerPaymentHistoryQueryDto,CustomerPaymentHistoryResponseDto,PaymentHistoryFilterStatus,} from "../../application/dto/payment-history.dto";
import {GetPaymentReceiptInputDto,PaymentReceiptFileDto,} from "../../application/dto/payment-receipt.dto";
import {
    CreatePaymentInputDto,
    CreatePaymentResponseDto,
    FailPaymentInputDto,
    FailPaymentResponseDto,
    VerifyPaymentInputDto,
    VerifyPaymentResponseDto,
} from "../../application/dto/payment.dto";

export class PaymentController {
    constructor(
        private readonly getCheckoutSummaryUseCase: IUseCase<GetCheckoutInputDto,CheckoutSummaryDto>,
        private readonly createPaymentUseCase: IUseCase<CreatePaymentInputDto,CreatePaymentResponseDto>,
        private readonly verifyPaymentUseCase: IUseCase<VerifyPaymentInputDto,VerifyPaymentResponseDto>,
        private readonly failPaymentUseCase: IUseCase<FailPaymentInputDto,FailPaymentResponseDto>,
        private readonly getCustomerPaymentHistoryUseCase: IUseCase<CustomerPaymentHistoryQueryDto, CustomerPaymentHistoryResponseDto>,
        private readonly getPaymentReceiptUseCase: IUseCase<GetPaymentReceiptInputDto, PaymentReceiptFileDto>
    ) {}

    getPaymentHistory = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const customerId = req.auth?.userId!;
            const { page, limit, search, status } = req.query as {
                page?: string;
                limit?: string;
                search?: string;
                status?: string;
            };

            const history = await this.getCustomerPaymentHistoryUseCase.execute({
                customerId,
                page: page ? Number(page) : 1,
                limit: limit ? Number(limit) : 10,
                search,
                status: status && status !== "ALL" ? (status as PaymentHistoryFilterStatus) : undefined,
            });

            sendResponse(res, "Payment history retrieved successfully", history);
        } catch (error) {
            next(error);
        }
    };

    getCheckoutSummary = async (req: Request,res: Response,next: NextFunction): Promise<void> => {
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

    createPayment = async (req: Request,res: Response,next: NextFunction): Promise<void> => {
        try {
            const userId = req.auth?.userId!;

            const { quotationId, amount } = req.body as {quotationId: string; amount: number;};

            const payment = await this.createPaymentUseCase.execute({
                quotationId,
                userId,
                amount,
            });

            sendResponse(res,"Payment initiated successfully",payment,HttpStatusCode.CREATED);
        } catch (error) {
            next(error);
        }
    };

    verifyPayment = async (req: Request,res: Response,next: NextFunction): Promise<void> => {
        try {
            const userId = req.auth?.userId!;

            const { razorpayReferenceId, razorpayPaymentId, razorpaySignature } = req.body

            const result = await this.verifyPaymentUseCase.execute({
                userId,
                razorpayReferenceId,
                razorpayPaymentId,
                razorpaySignature,
            });

            sendResponse(res, "Payment verified successfully", result);
        } catch (error) {
            next(error);
        }
    };

    failPayment = async (req: Request,res: Response,next: NextFunction): Promise<void> => {
        try {
            const userId = req.auth?.userId!;

            const { razorpayReferenceId, razorpayPaymentId } = req.body;

            const result = await this.failPaymentUseCase.execute({
                userId,
                razorpayReferenceId,
                razorpayPaymentId,
            });

            sendResponse(res, "Payment marked as failed", result);
        } catch (error) {
            next(error);
        }
    };

    downloadReceipt = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const userId = req.auth?.userId!;
            const paymentId = String(req.params.paymentId);

            const { filename, buffer } = await this.getPaymentReceiptUseCase.execute({
                paymentId,
                userId,
            });

            res.setHeader("Content-Type", "application/pdf");
            res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
            res.setHeader("Content-Length", buffer.length);
            res.status(HttpStatusCode.OK).send(buffer);
        } catch (error) {
            next(error);
        }
    };
}
