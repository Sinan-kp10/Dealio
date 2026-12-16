import { Router } from "express";
import { BACKEND_ROUTES } from "../../../../../shared/constants/route.constants";
import { enterpriseQuotationController, enterpriseAcceptedProposalController } from "../../../infrastructure/container/quotation.container";
import { enterpriseProposalController } from "../../../infrastructure/container/proposal.container";
import { authMiddleware } from "../../../../../app/middlewares/auth.middleware";
import { requireRole } from "../../../../../app/middlewares/role.middleware";
import { validateRequest } from "../../../../../app/middlewares/validate-request.middleware";
import { getEnterpriseQuotationsSchema } from "../../validators/enterprise/get-enterprise-quotations.schema";
import { getAcceptedProposalsSchema } from "../../validators/enterprise/get-accepted-proposals.schema";
import { getEnterpriseIdSchema } from "../../validators/enterprise/get-enterprise-id.schema";
import { createProposalSchema } from "../../validators/enterprise/create-proposal.schema";
import { proposalIdSchema } from "../../validators/enterprise/proposal-id.schema";


const router = Router();

router.use(authMiddleware);
router.use(requireRole("ENTERPRISE_MANAGER"));

router.get(BACKEND_ROUTES.QUOTATION_MANAGEMENT.ROOT, validateRequest(getEnterpriseQuotationsSchema, "query"), enterpriseQuotationController.getAvailableQuotations);
router.get(BACKEND_ROUTES.QUOTATION_MANAGEMENT.ACCEPTED_REQUESTS, validateRequest(getAcceptedProposalsSchema, "query"), enterpriseAcceptedProposalController.getAcceptedProposals);
router.get(BACKEND_ROUTES.QUOTATION_MANAGEMENT.ACCEPTED_REQUEST_BY_ID, validateRequest(proposalIdSchema, "params"), enterpriseAcceptedProposalController.getAcceptedProposalDetails);
router.get(BACKEND_ROUTES.QUOTATION_MANAGEMENT.ACCEPTED_REQUEST_QUOTATION_DETAILS, validateRequest(proposalIdSchema, "params"), enterpriseAcceptedProposalController.getAcceptedProposalQuotationDetails);
router.post(BACKEND_ROUTES.QUOTATION_MANAGEMENT.ACCEPTED_REQUEST_COMPLETION, validateRequest(proposalIdSchema, "params"), enterpriseAcceptedProposalController.requestCompletion);
router.get(BACKEND_ROUTES.QUOTATION_MANAGEMENT.BY_ID, validateRequest(getEnterpriseIdSchema, "params"), enterpriseQuotationController.getQuotationDetails);
router.post(BACKEND_ROUTES.QUOTATION_MANAGEMENT.NOT_INTERESTED, validateRequest(getEnterpriseIdSchema, "params"), enterpriseQuotationController.markNotInterested);
router.post(BACKEND_ROUTES.QUOTATION_MANAGEMENT.PROPOSALS, validateRequest(getEnterpriseIdSchema, "params"), validateRequest(createProposalSchema, "body"), enterpriseProposalController.createProposal);
router.patch(BACKEND_ROUTES.QUOTATION_MANAGEMENT.PROPOSAL_WITHDRAW, validateRequest(proposalIdSchema, "params"), enterpriseProposalController.withdrawProposal);

export default router;
