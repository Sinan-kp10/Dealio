import { Router } from "express";
import { BACKEND_ROUTES } from "../../../../../shared/constants/route.constants";
import { quotationRequestController } from "../../../infrastructure/container/quotation.container";
import { customerProposalController } from "../../../infrastructure/container/proposal.container";
import { authMiddleware } from "../../../../../app/middlewares/auth.middleware";
import { requireRole } from "../../../../../app/middlewares/role.middleware";
import { validateRequest } from "../../../../../app/middlewares/validate-request.middleware";
import { createQuotationRequestSchema } from "../../validators/customer/create-quotation-request.schema";
import { getQuotationRequestsSchema } from "../../validators/customer/get-quotation-requests.schema";
import { getQuotationRequestSchema } from "../../validators/customer/get-quotation-request-details.schema";
import { getReceivedProposalsSchema } from "../../validators/customer/get-received-proposals.schema";
import { getReceivedProposalDetailsSchema } from "../../validators/customer/get-received-proposal-details.schema";
import { respondQuotationCompletionSchema } from "../../validators/customer/respond-quotation-completion.schema";

const router = Router();

router.use(authMiddleware);
router.use(requireRole("CUSTOMER"));

router.get(BACKEND_ROUTES.QUOTATION_MANAGEMENT.ROOT, validateRequest(getQuotationRequestsSchema, "query"), quotationRequestController.getQuotationRequests);
router.get(BACKEND_ROUTES.QUOTATION_MANAGEMENT.RECENT, quotationRequestController.getRecentQuotationRequests);
router.get(BACKEND_ROUTES.QUOTATION_MANAGEMENT.BY_ID, validateRequest(getQuotationRequestSchema, "params"), quotationRequestController.getQuotationRequestDetails);
router.get(BACKEND_ROUTES.QUOTATION_MANAGEMENT.PROPOSALS, validateRequest(getQuotationRequestSchema, "params"), validateRequest(getReceivedProposalsSchema, "query"), customerProposalController.getReceivedProposals);
router.get(BACKEND_ROUTES.QUOTATION_MANAGEMENT.PROPOSAL_BY_ID, validateRequest(getReceivedProposalDetailsSchema, "params"), customerProposalController.getReceivedProposalDetails);
router.patch(BACKEND_ROUTES.QUOTATION_MANAGEMENT.PROPOSAL_ACCEPT, validateRequest(getReceivedProposalDetailsSchema, "params"), customerProposalController.acceptReceivedProposal);
router.post(BACKEND_ROUTES.QUOTATION_MANAGEMENT.ROOT, validateRequest(createQuotationRequestSchema), quotationRequestController.createQuotationRequest);
router.patch(BACKEND_ROUTES.QUOTATION_MANAGEMENT.BY_ID, validateRequest(getQuotationRequestSchema, "params"), quotationRequestController.cancelQuotationRequest);
router.post(BACKEND_ROUTES.QUOTATION_MANAGEMENT.RESPOND_COMPLETION,validateRequest(getQuotationRequestSchema, "params"),validateRequest(respondQuotationCompletionSchema, "body"),quotationRequestController.respondToCompletion);
router.post(BACKEND_ROUTES.QUOTATION_MANAGEMENT.COMPARE_PROPOSALS,validateRequest(getQuotationRequestSchema, "params"),customerProposalController.compareQuotationProposals);
export default router;
