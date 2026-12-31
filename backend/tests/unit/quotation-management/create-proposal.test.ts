import { describe, it, beforeEach } from "mocha";
import { expect } from "chai";
import { rejects } from "node:assert/strict";
import sinon from "sinon";

import { CreateProposalUseCase } from "../../../src/modules/quotation-management/application/use-cases/enterprise/create-proposal.use-case";
import type { IEnterpriseProposalRepository } from "../../../src/modules/quotation-management/domain/repositories/enterprise/enterprise-proposal.repository";
import type { CreateProposalInputDto } from "../../../src/modules/quotation-management/application/dto/enterprise/enterprise-proposal.dto";

describe("CreateProposalUseCase", () => {

    const input: CreateProposalInputDto = {
        userId: "user-101",
        quotationId: "quotation-101",
        itemName: "Laptop",
        description: "Business laptop",
        quantity: 5,
        unitPrice: 50000,
        deliveryTimeline: "5 days",
        warrantyCoverage: "1 year",
        replacementPolicy: "7 days"
    };

    const quotation = {
        customerId: "customer-101",
        productName: "Laptop",
        status: "PENDING"
    };

    const repository = {
        findEnterpriseIdByUserId: sinon.stub(),
        findQuotationById: sinon.stub(),
        findProposalByQuotationAndEnterprise: sinon.stub(),
        createEnterpriseProposal: sinon.stub()
    };

    const notificationService = {
        send: sinon.stub()
    };

    const useCase = new CreateProposalUseCase(
        repository as unknown as IEnterpriseProposalRepository,
        notificationService
    );

    beforeEach(() => {

        sinon.reset();

        repository.findEnterpriseIdByUserId.resolves("enterprise-101");

        repository.findQuotationById.resolves(quotation);

        repository.findProposalByQuotationAndEnterprise.resolves(null);

        repository.createEnterpriseProposal.resolves();

        notificationService.send.resolves();

    });

    it("should create a proposal with correct total amount", async () => {

        await useCase.execute(input);

        expect(repository.createEnterpriseProposal.calledOnce).to.equal(true);

        const [enterpriseId, data, totalAmount, proposalCode] = repository.createEnterpriseProposal.firstCall.args;

        expect(enterpriseId).to.equal("enterprise-101");

        expect(data).to.deep.equal(input);

        expect(totalAmount).to.equal(250000);

        expect(proposalCode).to.match(/^PRP-/);

    });

    it("should reject when enterprise is not found", async () => {

        repository.findEnterpriseIdByUserId.resolves(null);

        await rejects(useCase.execute(input), {
            message: "Enterprise not found"
        });

        expect(repository.createEnterpriseProposal.called).to.equal(false);

    });

    it("should reject when quotation is not found", async () => {

        repository.findQuotationById.resolves(null);

        await rejects(useCase.execute(input), {
            message: "Quotation not found"
        });

    });

    it("should reject cancelled quotations", async () => {

        repository.findQuotationById.resolves({
            ...quotation,
            status: "CANCELLED"
        });

        await rejects(useCase.execute(input), {
            message: "This quotation request has been cancelled by the customer"
        });

        expect(repository.createEnterpriseProposal.called).to.equal(false);

    });

    it("should reject duplicate proposals", async () => {

        repository.findProposalByQuotationAndEnterprise.resolves({
            id: "proposal-101"
        });

        await rejects(useCase.execute(input), {
            message: "A proposal has already been submitted for this quotation"
        });

        expect(repository.createEnterpriseProposal.called).to.equal(false);

    });

});