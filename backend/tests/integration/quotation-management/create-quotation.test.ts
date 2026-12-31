import { describe, it, beforeEach } from "mocha";
import { expect } from "chai";
import sinon from "sinon";
import express from "express";
import request from "supertest";

import { QuotationRequestController } from "../../../src/modules/quotation-management/presentation/controllers/customer/quotation-request.controller";
import { CreateQuotationRequestUseCase } from "../../../src/modules/quotation-management/application/use-cases/customer/create-quotation-request.use-case";
import type { IQuotationRequestRepository } from "../../../src/modules/quotation-management/domain/repositories/customer/quotation.request.repository";

import { createQuotationRequestSchema } from "../../../src/modules/quotation-management/presentation/validators/customer/create-quotation-request.schema";
import { validateRequest } from "../../../src/app/middlewares/validate-request.middleware";
import { requireRole } from "../../../src/app/middlewares/role.middleware";
import { errorHandler } from "../../../src/app/middlewares/error-handler.middleware";

describe("Quotation Creation API", () => {

    const repository = {
        createQuatationRequest: sinon.stub().resolves([])
    };

    const notificationService = {
        send: sinon.stub().resolves()
    };

    const useCase = new CreateQuotationRequestUseCase(
        repository as unknown as IQuotationRequestRepository,
        notificationService
    );

    const unusedUseCase = {
        execute: async (): Promise<never> => {
            throw new Error("Unexpected use case call");
        }
    };

    const controller = new QuotationRequestController(
        useCase,
        unusedUseCase,
        unusedUseCase,
        unusedUseCase,
        unusedUseCase,
        unusedUseCase
    );

    const app = express();

    app.use(express.json());

    app.use((req, _res, next) => {
        req.auth = {
            userId: "customer-101",
            email: "customer@gmail.com",
            role: "CUSTOMER"
        };

        next();
    });

    app.post(
        "/api/customer/quotations",
        requireRole("CUSTOMER"),
        validateRequest(createQuotationRequestSchema),
        controller.createQuotationRequest
    );

    app.use(errorHandler);

    const input = {
        productName: "Gaming Keyboard",
        categoryId: "550e8400-e29b-41d4-a716-446655440000",
        subCategoryId: "550e8400-e29b-41d4-a716-446655440001",
        quantity: 10,
        budget: 25000,
        location: "Kozhikode",
        description: "Required mechanical gaming keyboards"
    };

    beforeEach(() => {
        repository.createQuatationRequest.reset();
        notificationService.send.reset();

        repository.createQuatationRequest.resolves([]);
        notificationService.send.resolves();
    });

    it("should create a quotation successfully", async () => {

        const response = await request(app).post("/api/customer/quotations").send(input);

        expect(response.status).to.equal(201);
        expect(response.body.success).to.equal(true);

        expect(repository.createQuatationRequest.calledOnce).to.equal(true);

        expect(repository.createQuatationRequest.firstCall.args[0])
            .to.deep.equal({
                ...input,
                userId: "customer-101"
            });
    });

    it("should reject an invalid quotation quantity", async () => {

        const response = await request(app)
            .post("/api/customer/quotations")
            .send({
                ...input,
                quantity: 0
            });

        expect(response.status).to.equal(400);
        expect(response.body.success).to.equal(false);
        expect(response.body.errorCode).to.equal("VALIDATION_ERROR");

        expect(repository.createQuatationRequest.called).to.equal(false);
    });
});