import { GetEnterpriseDashboardUseCase } from "../../application/use-cases/get-enterprise-dashboard.use-case";
import { GetAdminDashboardUseCase } from "../../application/use-cases/get-admin-dashboard.use-case";
import { EnterpriseDashboardController } from "../../presentation/controllers/enterprise-dashboard.controller";
import { AdminDashboardController } from "../../presentation/controllers/admin-dashboard.controller";
import { PrismaEnterpriseDashboardRepository } from "../repositories/prisma-enterprise-dashboard.repository";
import { PrismaAdminDashboardRepository } from "../repositories/prisma-admin-dashboard.repository";

const enterpriseDashboardRepository = new PrismaEnterpriseDashboardRepository();
const getEnterpriseDashboardUseCase = new GetEnterpriseDashboardUseCase(enterpriseDashboardRepository);

export const enterpriseDashboardController = new EnterpriseDashboardController(getEnterpriseDashboardUseCase);

const adminDashboardRepository = new PrismaAdminDashboardRepository();
const getAdminDashboardUseCase = new GetAdminDashboardUseCase(adminDashboardRepository);

export const adminDashboardController = new AdminDashboardController(getAdminDashboardUseCase);
