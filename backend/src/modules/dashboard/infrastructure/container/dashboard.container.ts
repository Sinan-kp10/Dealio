import { GetEnterpriseDashboardUseCase } from "../../application/use-cases/get-enterprise-dashboard.use-case";
import { EnterpriseDashboardController } from "../../presentation/controllers/enterprise-dashboard.controller";
import { PrismaEnterpriseDashboardRepository } from "../repositories/prisma-enterprise-dashboard.repository";

const enterpriseDashboardRepository = new PrismaEnterpriseDashboardRepository();
const getEnterpriseDashboardUseCase = new GetEnterpriseDashboardUseCase(enterpriseDashboardRepository);

export const enterpriseDashboardController = new EnterpriseDashboardController(getEnterpriseDashboardUseCase);
