import { describe, it, beforeEach } from "mocha";
import { expect } from "chai";
import { rejects } from "node:assert/strict";
import sinon from "sinon";

import { AcceptReceivedProposalUseCase } from "../../../src/modules/quotation-management/application/use-cases/customer/accept-received-proposal.use-case";
import type { ICustomerProposalRepository } from "../../../src/modules/quotation-management/domain/repositories/customer/customer-proposal.repository";
import type { AcceptReceivedProposalInputDto } from "../../../src/modules/quotation-management/application/dto/customer/customer-received-proposal.dto";

describe("AcceptReceivedProposalUseCase", () => {

    const input: AcceptReceivedProposalInputDto = {
        proposalId: "proposal-101",
        quotationId: "quotation-101",
        userId: "customer-101"
    };

    const proposal = {
        id: "proposal-101",
        quotationId: "quotation-101",
        enterpriseId: "enterprise-101",
        customerId: "customer-101",
        productName: "Laptop",
        status: "PENDING",
        quotationStatus: "PROPOSAL_RECEIVED"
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

    beforeEach(() => {

        sinon.reset();

        repository.findById.resolves(proposal);

        repository.acceptReceivedProposal.resolves("manager-101");

        notificationService.send.resolves();

    });

    it("should accept a proposal successfully", async () => {

        await useCase.execute(input);

        expect(
            repository.acceptReceivedProposal.calledOnceWithExactly(
                "proposal-101",
                "quotation-101",
                "enterprise-101"
            )
        ).to.equal(true);

        expect(notificationService.send.calledOnce).to.equal(true);

    });

    it("should reject when proposal is not found", async () => {

        repository.findById.resolves(null);

        await rejects(useCase.execute(input), {
            message: "Proposal not found"
        });

    });

    it("should reject a proposal belonging to another quotation", async () => {

        repository.findById.resolves({
            ...proposal,
            quotationId: "quotation-102"
        });

        await rejects(useCase.execute(input), {
            message: "Proposal not found"
        });

    });

    it("should reject unauthorized customers", async () => {

        repository.findById.resolves({
            ...proposal,
            customerId: "customer-102"
        });

        await rejects(useCase.execute(input), {
            message: "You are not authorized to accept proposals for this quotation"
        });

        expect(repository.acceptReceivedProposal.called)
            .to.equal(false);

    });

    it("should reject closed quotations", async () => {

        repository.findById.resolves({
            ...proposal,
            quotationStatus: "ACCEPTED"
        });

        await rejects(useCase.execute(input), {
            message: "Cannot accept proposal because this quotation request is no longer open"
        });

    });

    it("should reject proposals that are no longer pending", async () => {

        repository.findById.resolves({
            ...proposal,
            status: "REJECTED"
        });

        await rejects(useCase.execute(input), {
            message: "This proposal is no longer available to accept"
        });

    });

});