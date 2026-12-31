import { describe, it, beforeEach } from "mocha";
import { expect } from "chai";
import sinon from "sinon";
import express from "express";
import request from "supertest";

import { CustomerProposalController } from "../../../src/modules/quotation-management/presentation/controllers/customer/customer-proposal.controller";
import { AcceptReceivedProposalUseCase } from "../../../src/modules/quotation-management/application/use-cases/customer/accept-received-proposal.use-case";
import type { ICustomerProposalRepository } from "../../../src/modules/quotation-management/domain/repositories/customer/customer-proposal.repository";

import { getReceivedProposalDetailsSchema } from "../../../src/modules/quotation-management/presentation/validators/customer/get-received-proposal-details.schema";
import { validateRequest } from "../../../src/app/middlewares/validate-request.middleware";
import { requireRole } from "../../../src/app/middlewares/role.middleware";
import { errorHandler } from "../../../src/app/middlewares/error-handler.middleware";

describe("Proposal Acceptance API", () => {

    const quotationId = "550e8400-e29b-41d4-a716-446655440000";
    const proposalId = "550e8400-e29b-41d4-a716-446655440001";

    const proposal = {
        id: proposalId,
        quotationId,
        enterpriseId: "enterprise-101",
        customerId: "customer-101",
        status: "PENDING",
        quotationStatus: "PROPOSAL_RECEIVED",
        productName: "Gaming Keyboard"
    };

    const repository = {
        findById: sinon.stub(),
        acceptReceivedProposal: sinon.stub()
    };

    const notificationService = {
        send: sinon.stub()
    };

    const useCase = new AcceptReceivedProposalUseCase(
        repository as unknown as ICustomerProposalRepository,
        notificationService
    );

    const unusedUseCase = {
        execute: async (): Promise<never> => {
            throw new Error("Unexpected use case call");
        }
    };

    const controller = new CustomerProposalController(
        unusedUseCase,
        unusedUseCase,
        useCase,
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

    app.patch(
        "/api/customer/quotations/:quotationId/proposals/:proposalId/accept",
        requireRole("CUSTOMER"),
        validateRequest(getReceivedProposalDetailsSchema, "params"),
        controller.acceptReceivedProposal
    );

    app.use(errorHandler);

    const url = `/api/customer/quotations/${quotationId}/proposals/${proposalId}/accept`;

    beforeEach(() => {

        sinon.reset();

        repository.findById.resolves(proposal);

        repository.acceptReceivedProposal.resolves("manager-101");

        notificationService.send.resolves();
    });

    it("should accept a proposal successfully", async () => {

        const response = await request(app).patch(url);

        expect(response.status).to.equal(200);
        expect(response.body.success).to.equal(true);

        expect(
            repository.acceptReceivedProposal.calledOnceWithExactly(
                proposalId,
                quotationId,
                "enterprise-101"
            )
        ).to.equal(true);

        expect(notificationService.send.calledOnce).to.equal(true);
    });

    it("should reject unauthorized customers", async () => {

        repository.findById.resolves({
            ...proposal,
            customerId: "customer-999"
        });

        const response = await request(app).patch(url);

        expect(response.status).to.equal(403);
        expect(response.body.success).to.equal(false);

        expect(repository.acceptReceivedProposal.called).to.equal(false);
    });

    it("should reject invalid proposal IDs", async () => {

        const response = await request(app).patch(
            `/api/customer/quotations/${quotationId}/proposals/invalid-id/accept`
        );

        expect(response.status).to.equal(400);
        expect(response.body.errorCode).to.equal("VALIDATION_ERROR");

        expect(repository.findById.called).to.equal(false);
    });
});