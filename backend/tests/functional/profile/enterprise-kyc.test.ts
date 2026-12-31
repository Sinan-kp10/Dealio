import { describe, it } from "mocha";
import { expect } from "chai";
import { rejects } from "node:assert/strict";
import sinon from "sinon";

import { CreateEnterpriseKycUseCase } from "../../../src/modules/profile/application/use-cases/enterprise/create-enterprise-kyc.use-case";
import { UpdateEnterpriseKycUseCase } from "../../../src/modules/profile/application/use-cases/enterprise/update-enterprise-kyc.use-case";
import { VerfyEnterpriseKycUseCase } from "../../../src/modules/profile/application/use-cases/admin/verify-enterprise-kyc.use-case";
import { RejectEnterpriseKycUseCase } from "../../../src/modules/profile/application/use-cases/admin/reject-enterprise-kyc.use-case";

import type { IEnterpriseKycRepository } from "../../../src/modules/profile/domain/repositories/enterprise-kyc.repository";
import type { IProfileVerficationRepository } from "../../../src/modules/profile/domain/repositories/profile-verification.repository";
import type { ActiveKycEntity, KycRequestEntity } from "../../../src/modules/profile/domain/entities/enterprise-kyc.entity";
import type { IStorageService } from "../../../src/shared/interfaces/IStorageService";

describe("Enterprise KYC Functional Testing", () => {

    const userId = "manager-101";
    const enterpriseId = "enterprise-101";

    const input = {
        userId,
        businessType: "PRIVATE_LIMITED",
        fullLegalName: "Tech Solutions Pvt Ltd",
        documentType: "GST_CERTIFICATE",
        file: {
            buffer: Buffer.from("test-document"),
            mimetype: "image/png",
            size: 13
        }
    };

    function setup() {

        let activeKyc: ActiveKycEntity | null = null;
        let pendingRequest: KycRequestEntity | null = null;

        const kycRepository: IEnterpriseKycRepository = {

            findById: async () => ({
                userId,
                enterpriseId
            }),

            getKycDetails: async () => ({
                activeKyc,
                pendingRequest
            }),

            createKycRequest: async (_enterpriseId, data) => {

                pendingRequest = {
                    ...data,
                    id: "kyc-101",
                    status: "PENDING",
                    rejectionReason: null,
                    verifiedAt: null
                };

                return pendingRequest;
            }
        };

        const verificationRepository = {

            VerfyEnterpriseKyc: async () => {

                if (!pendingRequest) {
                    throw new Error("No KYC request in test fixture");
                }

                activeKyc = {
                    ...pendingRequest,
                    verifiedAt: new Date()
                };

                pendingRequest = null;

                return userId;
            },

            rejectEnterpriseKyc: async (
                _enterpriseId: string,
                reason: string
            ) => {

                if (!pendingRequest) {
                    throw new Error("No KYC request in test fixture");
                }

                pendingRequest = {
                    ...pendingRequest,
                    status: "REJECTED",
                    rejectionReason: reason
                };

                return userId;
            }
        };

        const storageService = {
            uploadFile: sinon.stub().resolves()
        };

        const notificationService = {
            send: sinon.stub().resolves()
        };

        const createUseCase = new CreateEnterpriseKycUseCase(
            kycRepository,
            storageService as unknown as IStorageService
        );

        const updateUseCase = new UpdateEnterpriseKycUseCase(
            kycRepository,
            storageService as unknown as IStorageService
        );

        const verifyUseCase = new VerfyEnterpriseKycUseCase(
            verificationRepository as unknown as IProfileVerficationRepository,
            notificationService
        );

        const rejectUseCase = new RejectEnterpriseKycUseCase(
            verificationRepository as unknown as IProfileVerficationRepository,
            notificationService
        );

        return {
            createUseCase,
            updateUseCase,
            verifyUseCase,
            rejectUseCase,
            kycRepository,
            notificationService,
            storageService
        };
    }

    it("should prevent duplicate pending KYC submissions", async () => {

        const { createUseCase, storageService } = setup();

        await createUseCase.execute(input);

        await rejects(
            createUseCase.execute(input),
            { statusCode: 409 }
        );

        expect(storageService.uploadFile.calledOnce)
            .to.equal(true);
    });

    it("should allow resubmission after rejection and prevent duplicate initial submissions after approval", async () => {

        const {
            createUseCase,
            rejectUseCase,
            verifyUseCase,
            notificationService
        } = setup();

        // Submit initial KYC
        await createUseCase.execute(input);

        // Admin rejects KYC
        await rejectUseCase.execute({
            enterpriseId,
            reason: "Document is unclear"
        });

        // Enterprise resubmits KYC
        const resubmittedKyc = await createUseCase.execute(input);

        expect(resubmittedKyc.status).to.equal("PENDING");

        // Admin approves KYC
        await verifyUseCase.execute(enterpriseId);

        // Prevent another initial KYC submission
        await rejects(
            createUseCase.execute(input),
            { statusCode: 409 }
        );

        sinon.assert.calledWithMatch(
            notificationService.send,
            {
                userId,
                type: "KYC_REJECTED"
            }
        );

        sinon.assert.calledWithMatch(
            notificationService.send,
            {
                userId,
                type: "KYC_VERIFIED"
            }
        );
    });

    it("should allow verified enterprises to request KYC changes for admin approval", async () => {

        const {
            createUseCase,
            verifyUseCase,
            updateUseCase,
            kycRepository,
            notificationService
        } = setup();

        // Submit initial KYC
        await createUseCase.execute(input);

        // Admin approves initial KYC
        await verifyUseCase.execute(enterpriseId);

        // Enterprise requests KYC changes
        const updatedKyc = await updateUseCase.execute({
            userId,
            fullLegalName: "Tech Solutions India Pvt Ltd"
        });

        expect(updatedKyc.status).to.equal("PENDING");

        expect(updatedKyc.fullLegalName)
            .to.equal("Tech Solutions India Pvt Ltd");

        // Original verified KYC remains active
        const beforeApproval = await kycRepository.getKycDetails(
            enterpriseId
        );

        expect(beforeApproval.activeKyc?.fullLegalName)
            .to.equal(input.fullLegalName);

        // Prevent another update while under review
        await rejects(
            updateUseCase.execute({
                userId,
                fullLegalName: "Another Company Name"
            }),
            { statusCode: 409 }
        );

        // Admin approves updated KYC
        await verifyUseCase.execute(enterpriseId);

        // Verify simulated final KYC details
        const afterApproval = await kycRepository.getKycDetails(
            enterpriseId
        );

        expect(afterApproval.activeKyc?.fullLegalName)
            .to.equal("Tech Solutions India Pvt Ltd");

        expect(afterApproval.pendingRequest).to.equal(null);

        expect(notificationService.send.callCount).to.equal(2);
    });
});